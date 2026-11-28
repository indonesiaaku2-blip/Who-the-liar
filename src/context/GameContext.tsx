import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import {
  CHARACTERS,
  INITIAL_CALL_LOGS,
  INITIAL_MESSAGES,
  NUGRAHA_TRAP_REPLY,
  STORY_STEPS,
  WIRA_TRAP_REPLY,
  X_POSTS_BY_BABAK,
} from '../data/story';
import {
  AppScreen,
  AutoReplyCue,
  BabakNumber,
  CallLogEntry,
  CharacterId,
  ChatId,
  ChatMessage,
  PushNotification,
  ReplyOption,
  StoryQueuedMessage,
  XPost,
} from '../types';
import { soundEngine } from '../utils/sound';

interface GameContextValue {
  // Lock Screen & Navigation
  isLocked: boolean;
  unlockToHome: () => void;
  unlockToChat: (chatId: ChatId) => void;
  activeApp: AppScreen;
  appOrigin: string;
  activeChatId: ChatId | null;
  clockTime: string;
  dateLabel: string;
  babak: BabakNumber;
  isMuted: boolean;
  toggleMute: () => void;
  volume: number;
  setVolume: (vol: number) => void;
  brightness: number;
  setBrightness: (val: number) => void;
  isControlCenterOpen: boolean;
  setControlCenterOpen: (open: boolean) => void;

  // Navigation actions
  openApp: (app: AppScreen, origin?: string) => void;
  goHome: () => void;
  openChat: (chatId: ChatId) => void;
  closeChat: () => void;
  jumpToNotification: (notif: PushNotification) => void;
  dismissNotification: () => void;

  // Messages & Typing & Manual Reply
  messages: ChatMessage[];
  typingByChat: Record<ChatId, CharacterId | null>;
  unreadByChat: Record<ChatId, number>;
  totalUnreadMessages: number;
  getAutoReplyCue: (chatId: ChatId) => AutoReplyCue | null;
  commitManualReply: (chatId: ChatId, text: string, nextStepId: string) => void;
  getAvailableChoices: (chatId: ChatId) => ReplyOption[];
  selectReply: (chatId: ChatId, option: ReplyOption) => void;

  // X (Twitter) state
  unreadXCount: number;
  likedPostIds: Record<string, boolean>;
  repostedPostIds: Record<string, boolean>;
  bookmarkedPostIds: Record<string, boolean>;
  userXPosts: XPost[];
  toggleLikePost: (postId: string) => void;
  toggleRepostPost: (postId: string) => void;
  toggleBookmarkPost: (postId: string) => void;
  createUserXPost: (content: string) => void;

  // Phone logs
  callLogs: CallLogEntry[];
  unreadPhoneCount: number;

  // Push Notification
  pushNotification: PushNotification | null;

  // Narrative tension
  tension: number;
  suspicion: number;
  resetGame: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLocked, setIsLocked] = useState(true);
  const [activeApp, setActiveApp] = useState<AppScreen>('home');
  const [appOrigin, setAppOrigin] = useState<string>('62% 90%');
  const [activeChatId, setActiveChatId] = useState<ChatId | null>(null);
  const [clockTime, setClockTime] = useState('19:15');
  const [dateLabel, setDateLabel] = useState('Sabtu, 28 Nov');
  const [babak, setBabak] = useState<BabakNumber>(1);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState(0.85);
  const [brightness, setBrightnessState] = useState(1);
  const [isControlCenterOpen, setControlCenterOpen] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [typingByChat, setTypingByChat] = useState<Record<ChatId, CharacterId | null>>({
    group: null,
    wira: null,
    nirmala: null,
    nugraha: null,
  });
  const [unreadByChat, setUnreadByChat] = useState<Record<ChatId, number>>({
    group: 3,
    wira: 0,
    nirmala: 0,
    nugraha: 0,
  });

  const [unreadXCount, setUnreadXCount] = useState(2);
  const [likedPostIds, setLikedPostIds] = useState<Record<string, boolean>>({});
  const [repostedPostIds, setRepostedPostIds] = useState<Record<string, boolean>>({});
  const [bookmarkedPostIds, setBookmarkedPostIds] = useState<Record<string, boolean>>({});
  const [userXPosts, setUserXPosts] = useState<XPost[]>([]);
  const [pushNotification, setPushNotification] = useState<PushNotification | null>(null);

  const [callLogs, setCallLogs] = useState<CallLogEntry[]>(INITIAL_CALL_LOGS);
  const [unreadPhoneCount, setUnreadPhoneCount] = useState(0);

  const [currentStepId, setCurrentStepId] = useState<string>('step_1_start');
  const [isStepDelivering, setIsStepDelivering] = useState<boolean>(false);

  // Babak 3 dual trap states
  const [trapWiraSent, setTrapWiraSent] = useState(false);
  const [trapNugrahaSent, setTrapNugrahaSent] = useState(false);
  const [trapWiraReplied, setTrapWiraReplied] = useState(false);
  const [trapNugrahaReplied, setTrapNugrahaReplied] = useState(false);

  // Narrative meters
  const [tension, setTension] = useState(1);
  const [suspicion, setSuspicion] = useState(0);

  // Refs for background timers so they always read fresh state
  const isLockedRef = useRef<boolean>(isLocked);
  const activeAppRef = useRef<AppScreen>(activeApp);
  const activeChatIdRef = useRef<ChatId | null>(activeChatId);
  const babakRef = useRef<BabakNumber>(babak);
  const timersRef = useRef<number[]>([]);
  const notifTimerRef = useRef<number | null>(null);
  const queueEpochRef = useRef<number>(0);

  const chatQueuesRef = useRef<Record<ChatId, StoryQueuedMessage[]>>({
    group: [],
    wira: [],
    nirmala: [],
    nugraha: [],
  });
  const chatBusyRef = useRef<Record<ChatId, boolean>>({
    group: false,
    wira: false,
    nirmala: false,
    nugraha: false,
  });

  useEffect(() => {
    isLockedRef.current = isLocked;
  }, [isLocked]);

  useEffect(() => {
    activeAppRef.current = activeApp;
  }, [activeApp]);

  useEffect(() => {
    activeChatIdRef.current = activeChatId;
  }, [activeChatId]);

  useEffect(() => {
    babakRef.current = babak;
  }, [babak]);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
    if (notifTimerRef.current !== null) {
      clearTimeout(notifTimerRef.current);
      notifTimerRef.current = null;
    }
  }, []);

  const scheduleTimeout = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  const showBanner = useCallback((notif: Omit<PushNotification, 'id'>) => {
    if (isLockedRef.current) return;
    const fullNotif: PushNotification = {
      ...notif,
      id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    };
    setPushNotification(fullNotif);
    if (notifTimerRef.current !== null) {
      clearTimeout(notifTimerRef.current);
    }
    notifTimerRef.current = window.setTimeout(() => {
      setPushNotification((prev) => (prev?.id === fullNotif.id ? null : prev));
    }, 4800);
  }, []);

  const processChatQueue = useCallback(
    (chatId: ChatId, epoch: number, onQueueEmpty?: () => void) => {
      if (epoch !== queueEpochRef.current) return;
      const queue = chatQueuesRef.current[chatId];
      if (!queue || queue.length === 0) {
        chatBusyRef.current[chatId] = false;
        setTypingByChat((prev) => ({ ...prev, [chatId]: null }));
        if (onQueueEmpty) onQueueEmpty();
        return;
      }

      chatBusyRef.current[chatId] = true;
      const nextMsg = queue.shift()!;
      const proportionalDelay = nextMsg.isSystem
        ? 900
        : Math.min(3500, Math.max(1500, Math.round(1150 + nextMsg.text.length * 15)));

      if (!nextMsg.isSystem) {
        setTypingByChat((prev) => ({ ...prev, [chatId]: nextMsg.senderId }));
      }

      scheduleTimeout(() => {
        if (epoch !== queueEpochRef.current) return;

        setTypingByChat((prev) => ({ ...prev, [chatId]: null }));
        const newMessage: ChatMessage = {
          id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          chatId: nextMsg.chatId,
          senderId: nextMsg.senderId,
          text: nextMsg.text,
          timestamp: nextMsg.timestamp,
          isSystem: nextMsg.isSystem,
        };
        setMessages((prev) => [...prev, newMessage]);

        const isViewingThisChat =
          !isLockedRef.current &&
          activeAppRef.current === 'messages' &&
          activeChatIdRef.current === nextMsg.chatId;

        if (!isViewingThisChat && !nextMsg.isSystem) {
          setUnreadByChat((prev) => ({
            ...prev,
            [nextMsg.chatId]: (prev[nextMsg.chatId] || 0) + 1,
          }));
          const sender = CHARACTERS[nextMsg.senderId];
          const title =
            nextMsg.chatId === 'group' ? `Konsolidasi Aksi` : sender?.name || 'Pesan Baru';
          const body =
            nextMsg.chatId === 'group' ? `${sender?.shortName}: ${nextMsg.text}` : nextMsg.text;

          showBanner({
            app: 'messages',
            title,
            body,
            targetChatId: nextMsg.chatId,
            avatar: sender?.avatar,
            timestamp: 'sekarang',
          });
          soundEngine.playMessageTone();
        } else if (!nextMsg.isSystem) {
          soundEngine.playMessageTone();
        }

        scheduleTimeout(() => {
          processChatQueue(chatId, epoch, onQueueEmpty);
        }, 380);
      }, proportionalDelay);
    },
    [scheduleTimeout, showBanner]
  );

  const enterStep = useCallback(
    (stepId: string) => {
      const step = STORY_STEPS[stepId];
      if (!step) return;

      const epoch = queueEpochRef.current;
      setCurrentStepId(stepId);

      if (step.clockTime) setClockTime(step.clockTime);
      if (step.dateLabel) setDateLabel(step.dateLabel);

      if (step.babak > babakRef.current) {
        babakRef.current = step.babak;
        setBabak(step.babak);
        const newPosts = X_POSTS_BY_BABAK[step.babak] || [];
        if (newPosts.length > 0 && activeAppRef.current !== 'x') {
          setUnreadXCount((c) => c + newPosts.length);
          const topPost = newPosts[0];
          scheduleTimeout(() => {
            if (epoch !== queueEpochRef.current) return;
            if (activeAppRef.current !== 'x') {
              showBanner({
                app: 'x',
                title: `${topPost.authorName} (${topPost.handle})`,
                body: topPost.content,
                timestamp: 'sekarang',
              });
              soundEngine.playXNotification();
            }
          }, 450);
        }
      }

      const incoming = step.incomingMessages || [];
      if (incoming.length === 0) {
        setIsStepDelivering(false);
        return;
      }

      setIsStepDelivering(true);

      const grouped: Partial<Record<ChatId, StoryQueuedMessage[]>> = {};
      for (const msg of incoming) {
        if (!grouped[msg.chatId]) grouped[msg.chatId] = [];
        grouped[msg.chatId]!.push(msg);
      }

      const chatIds = Object.keys(grouped) as ChatId[];
      let remainingQueues = chatIds.length;

      const handleOneQueueDone = () => {
        remainingQueues -= 1;
        if (remainingQueues <= 0) {
          if (epoch !== queueEpochRef.current) return;
          setIsStepDelivering(false);

          if (step.autoAdvanceNextStepId) {
            scheduleTimeout(() => {
              if (epoch !== queueEpochRef.current) return;
              enterStep(step.autoAdvanceNextStepId!);
            }, step.autoAdvanceDelayMs || 2200);
          }
        }
      };

      chatIds.forEach((cId) => {
        chatQueuesRef.current[cId].push(...grouped[cId]!);
        if (!chatBusyRef.current[cId]) {
          processChatQueue(cId, epoch, handleOneQueueDone);
        }
      });
    },
    [processChatQueue, scheduleTimeout, showBanner]
  );

  // Watch Babak 3 dual trap completion
  useEffect(() => {
    if (
      currentStepId === 'step_3_trap_active' &&
      trapWiraReplied &&
      trapNugrahaReplied
    ) {
      const epoch = queueEpochRef.current;
      const timer = window.setTimeout(() => {
        if (epoch !== queueEpochRef.current) return;
        enterStep('step_3_trap_sprung');
      }, 4800);
      timersRef.current.push(timer);
    }
  }, [currentStepId, trapWiraReplied, trapNugrahaReplied, enterStep]);

  useEffect(() => {
    return () => {
      clearAllTimers();
    };
  }, [clearAllTimers]);

  const unlockToHome = useCallback(() => {
    soundEngine.unlock();
    soundEngine.playTap();
    setIsLocked(false);
    setActiveApp('home');
    setActiveChatId(null);
  }, []);

  const unlockToChat = useCallback((chatId: ChatId) => {
    soundEngine.unlock();
    soundEngine.playTap();
    setAppOrigin('62% 90%');
    setIsLocked(false);
    setActiveApp('messages');
    setActiveChatId(chatId);
    setUnreadByChat((prev) => ({ ...prev, [chatId]: 0 }));
  }, []);

  const toggleMute = useCallback(() => {
    soundEngine.unlock();
    setIsMuted((prev) => {
      const next = !prev;
      soundEngine.setMuted(next);
      return next;
    });
  }, []);

  const setVolume = useCallback((vol: number) => {
    soundEngine.unlock();
    const clamped = Math.max(0, Math.min(1, vol));
    setVolumeState(clamped);
    setIsMuted(clamped === 0);
    soundEngine.setVolume(clamped);
  }, []);

  const setBrightness = useCallback((val: number) => {
    const clamped = Math.max(0.45, Math.min(1, val));
    setBrightnessState(clamped);
  }, []);

  const DEFAULT_APP_ORIGINS: Record<AppScreen, string> = {
    home: '50% 50%',
    messages: '16% 42%',
    x: '38% 42%',
    notes: '62% 42%',
    photos: '84% 42%',
    weather: '16% 56%',
    settings: '38% 56%',
    phone: '16% 90%',
    safari: '38% 90%',
  };

  const openApp = useCallback((app: AppScreen, origin?: string) => {
    soundEngine.unlock();
    soundEngine.playTap();
    if (app !== 'home') {
      setAppOrigin(origin || DEFAULT_APP_ORIGINS[app] || '50% 50%');
    }
    setActiveApp(app);
    if (app === 'x') {
      setUnreadXCount(0);
      setPushNotification((prev) => (prev?.app === 'x' ? null : prev));
    }
    if (app === 'phone') {
      setUnreadPhoneCount(0);
    }
    if (app === 'home') {
      setActiveChatId(null);
    }
  }, []);

  const goHome = useCallback(() => {
    soundEngine.unlock();
    soundEngine.playTap();
    setActiveApp('home');
    setActiveChatId(null);
  }, []);

  const openChat = useCallback((chatId: ChatId) => {
    soundEngine.unlock();
    soundEngine.playTap();
    setAppOrigin('62% 90%');
    setActiveApp('messages');
    setActiveChatId(chatId);
    setUnreadByChat((prev) => ({ ...prev, [chatId]: 0 }));
    setPushNotification((prev) =>
      prev?.app === 'messages' && prev?.targetChatId === chatId ? null : prev
    );
  }, []);

  const closeChat = useCallback(() => {
    soundEngine.unlock();
    soundEngine.playTap();
    setActiveChatId(null);
  }, []);

  const jumpToNotification = useCallback((notif: PushNotification) => {
    soundEngine.unlock();
    soundEngine.playTap();
    setPushNotification(null);
    setIsLocked(false);
    if (notif.app === 'messages' && notif.targetChatId) {
      setActiveApp('messages');
      setActiveChatId(notif.targetChatId);
      setUnreadByChat((prev) => ({ ...prev, [notif.targetChatId!]: 0 }));
    } else if (notif.app === 'x') {
      setActiveApp('x');
      setActiveChatId(null);
      setUnreadXCount(0);
    }
  }, []);

  const dismissNotification = useCallback(() => {
    setPushNotification(null);
  }, []);

  const getAutoReplyCue = useCallback(
    (chatId: ChatId): AutoReplyCue | null => {
      const step = STORY_STEPS[currentStepId];
      if (!step || isStepDelivering || step.dualTrapMode) return null;
      if (step.activeChatForCue === chatId && step.autoReply) {
        return step.autoReply;
      }
      return null;
    },
    [currentStepId, isStepDelivering]
  );

  const commitManualReply = useCallback(
    (chatId: ChatId, customText: string, nextStepId: string) => {
      const trimmed = customText.trim();
      if (!trimmed) return;
      soundEngine.unlock();
      soundEngine.playWhoosh();

      const msg: ChatMessage = {
        id: `adrian-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        chatId,
        senderId: 'adrian',
        text: trimmed,
        timestamp: clockTime,
      };
      setMessages((prev) => [...prev, msg]);

      const epoch = queueEpochRef.current;
      scheduleTimeout(() => {
        if (epoch !== queueEpochRef.current) return;
        enterStep(nextStepId);
      }, 420);
    },
    [clockTime, enterStep, scheduleTimeout]
  );

  const getAvailableChoices = useCallback(
    (chatId: ChatId): ReplyOption[] => {
      const step = STORY_STEPS[currentStepId];
      if (!step) return [];

      if (step.dualTrapMode) {
        if (chatId === 'wira' && !trapWiraSent && !typingByChat.wira) {
          return step.wiraChoices || [];
        }
        if (chatId === 'nugraha' && !trapNugrahaSent && !typingByChat.nugraha) {
          return step.nugrahaChoices || [];
        }
        return [];
      }

      if (isStepDelivering) return [];
      if (step.activeChatForCue === chatId && step.choices) {
        return step.choices;
      }
      return [];
    },
    [currentStepId, isStepDelivering, trapWiraSent, trapNugrahaSent, typingByChat.wira, typingByChat.nugraha]
  );

  const selectReply = useCallback(
    (chatId: ChatId, option: ReplyOption) => {
      soundEngine.unlock();
      soundEngine.playWhoosh();

      const msg: ChatMessage = {
        id: `adrian-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        chatId,
        senderId: 'adrian',
        text: option.text,
        timestamp: clockTime,
      };
      setMessages((prev) => [...prev, msg]);

      if (option.tensionDelta) {
        setTension((t) => Math.min(10, t + option.tensionDelta!));
      }
      if (option.suspicionDelta) {
        setSuspicion((s) => Math.min(10, s + option.suspicionDelta!));
      }

      const epoch = queueEpochRef.current;

      if (option.nextStepId === 'trap_wira_done') {
        setTrapWiraSent(true);
        chatQueuesRef.current.wira.push(WIRA_TRAP_REPLY);
        if (!chatBusyRef.current.wira) {
          processChatQueue('wira', epoch, () => {
            if (epoch === queueEpochRef.current) {
              setTrapWiraReplied(true);
            }
          });
        }
        return;
      }

      if (option.nextStepId === 'trap_nugraha_done') {
        setTrapNugrahaSent(true);
        chatQueuesRef.current.nugraha.push(NUGRAHA_TRAP_REPLY);
        if (!chatBusyRef.current.nugraha) {
          processChatQueue('nugraha', epoch, () => {
            if (epoch === queueEpochRef.current) {
              setTrapNugrahaReplied(true);
            }
          });
        }
        return;
      }

      scheduleTimeout(() => {
        if (epoch !== queueEpochRef.current) return;
        enterStep(option.nextStepId);
      }, 450);
    },
    [clockTime, enterStep, processChatQueue, scheduleTimeout]
  );

  const toggleLikePost = useCallback((postId: string) => {
    soundEngine.unlock();
    soundEngine.playTap();
    setLikedPostIds((prev) => ({ ...prev, [postId]: !prev[postId] }));
  }, []);

  const toggleRepostPost = useCallback((postId: string) => {
    soundEngine.unlock();
    soundEngine.playTap();
    setRepostedPostIds((prev) => ({ ...prev, [postId]: !prev[postId] }));
  }, []);

  const toggleBookmarkPost = useCallback((postId: string) => {
    soundEngine.unlock();
    soundEngine.playTap();
    setBookmarkedPostIds((prev) => ({ ...prev, [postId]: !prev[postId] }));
  }, []);

  const createUserXPost = useCallback(
    (content: string) => {
      const trimmed = content.trim();
      if (!trimmed) return;
      soundEngine.unlock();
      soundEngine.playWhoosh();
      const newPost: XPost = {
        id: `x-user-${Date.now()}`,
        authorName: 'Adrian Maheswara',
        handle: '@adrian_mhswr',
        avatarText: 'AM',
        avatarColor: '#007AFF',
        timeAgo: 'now',
        content: trimmed,
        likes: 0,
        reposts: 0,
        replies: 0,
        babak: babakRef.current,
      };
      setUserXPosts((prev) => [newPost, ...prev]);
    },
    []
  );

  const resetGame = useCallback(() => {
    soundEngine.unlock();
    soundEngine.playTap();
    queueEpochRef.current += 1;
    clearAllTimers();
    chatQueuesRef.current = { group: [], wira: [], nirmala: [], nugraha: [] };
    chatBusyRef.current = { group: false, wira: false, nirmala: false, nugraha: false };

    setIsLocked(true);
    setActiveApp('home');
    setActiveChatId(null);
    setClockTime('19:15');
    setDateLabel('Sabtu, 28 Nov');
    setControlCenterOpen(false);
    babakRef.current = 1;
    setBabak(1);
    setMessages(INITIAL_MESSAGES);
    setTypingByChat({ group: null, wira: null, nirmala: null, nugraha: null });
    setUnreadByChat({ group: 3, wira: 0, nirmala: 0, nugraha: 0 });
    setUnreadXCount(2);
    setUnreadPhoneCount(0);
    setCallLogs(INITIAL_CALL_LOGS);
    setLikedPostIds({});
    setRepostedPostIds({});
    setBookmarkedPostIds({});
    setUserXPosts([]);
    setPushNotification(null);
    setCurrentStepId('step_1_start');
    setIsStepDelivering(false);
    setTrapWiraSent(false);
    setTrapNugrahaSent(false);
    setTrapWiraReplied(false);
    setTrapNugrahaReplied(false);
    setTension(1);
    setSuspicion(0);
  }, [clearAllTimers]);

  const totalUnreadMessages =
    (unreadByChat.group || 0) +
    (unreadByChat.wira || 0) +
    (unreadByChat.nirmala || 0) +
    (unreadByChat.nugraha || 0);

  return (
    <GameContext.Provider
      value={{
        isLocked,
        unlockToHome,
        unlockToChat,
        activeApp,
        appOrigin,
        activeChatId,
        clockTime,
        dateLabel,
        babak,
        isMuted,
        toggleMute,
        volume,
        setVolume,
        brightness,
        setBrightness,
        isControlCenterOpen,
        setControlCenterOpen,
        openApp,
        goHome,
        openChat,
        closeChat,
        jumpToNotification,
        dismissNotification,
        messages,
        typingByChat,
        unreadByChat,
        totalUnreadMessages,
        getAutoReplyCue,
        commitManualReply,
        getAvailableChoices,
        selectReply,
        unreadXCount,
        likedPostIds,
        repostedPostIds,
        bookmarkedPostIds,
        userXPosts,
        toggleLikePost,
        toggleRepostPost,
        toggleBookmarkPost,
        createUserXPost,
        callLogs,
        unreadPhoneCount,
        pushNotification,
        tension,
        suspicion,
        resetGame,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used inside GameProvider');
  return ctx;
}
