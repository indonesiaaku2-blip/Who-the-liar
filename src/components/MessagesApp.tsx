import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  Search,
  ArrowUp,
  ChevronRight,
  Plus,
  SquarePen,
  Video,
  X,
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { CHARACTERS, CHAT_ROOMS } from '../data/story';
import { ChatId, ReplyOption } from '../types';
import { soundEngine } from '../utils/sound';
import { Avatar, GroupAvatar } from './Avatar';

const CHAT_ORDER: ChatId[] = ['group', 'wira', 'nirmala', 'nugraha'];

const BubbleTailRight: React.FC = () => (
  <svg
    width="22"
    height="17"
    viewBox="0 0 22 17"
    fill="none"
    aria-hidden="true"
    className="pointer-events-none absolute -right-[5.5px] bottom-0 text-[#1686FF]"
  >
    <path
      d="M0 17H6.5C11.2 17 14.3 15.4 15.8 13.7C17.2 15.5 19.4 16.7 21.5 16.8C19.8 15.2 18 12.6 17.2 9C16.7 6.5 16.4 3.8 16.25 1.1L12.5 1.1L0 11V17Z"
      fill="currentColor"
    />
  </svg>
);

const BubbleTailLeft: React.FC = () => (
  <svg
    width="22"
    height="17"
    viewBox="0 0 22 17"
    fill="none"
    aria-hidden="true"
    className="pointer-events-none absolute -left-[5.5px] bottom-0 text-[#E9E9EB]"
  >
    <path
      d="M22 17H15.5C10.8 17 7.7 15.4 6.2 13.7C4.8 15.5 2.6 16.7 0.5 16.8C2.2 15.2 4 12.6 4.8 9C5.3 6.5 5.6 3.8 5.75 1.1L9.5 1.1L22 11V17Z"
      fill="currentColor"
    />
  </svg>
);

export const MessagesApp: React.FC = () => {
  const {
    activeChatId,
    openChat,
    closeChat,
    messages,
    typingByChat,
    unreadByChat,
    totalUnreadMessages,
    getAutoReplyCue,
    commitManualReply,
    getAvailableChoices,
    selectReply,
  } = useGame();

  const [searchQuery, setSearchQuery] = useState('');
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [typingPhase, setTypingPhase] = useState<'idle' | 'typing' | 'ready'>('idle');
  const [autoTypedText, setAutoTypedText] = useState('');
  const [pendingChoice, setPendingChoice] = useState<ReplyOption | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const autoTypeTimerRef = useRef<number | null>(null);

  const currentChatMessages = useMemo(() => {
    if (!activeChatId) return [];
    return messages.filter((m) => m.chatId === activeChatId);
  }, [messages, activeChatId]);

  const manualCue = activeChatId ? getAutoReplyCue(activeChatId) : null;
  const choices = activeChatId ? getAvailableChoices(activeChatId) : [];
  const activeTypingSender = activeChatId ? typingByChat[activeChatId] : null;
  const choicesKey = choices.map((c) => c.id).join(',');

  useEffect(() => {
    return () => {
      if (autoTypeTimerRef.current !== null) {
        clearInterval(autoTypeTimerRef.current);
        autoTypeTimerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    setTypingPhase('idle');
    setAutoTypedText('');
    setPendingChoice(null);
    if (autoTypeTimerRef.current !== null) {
      clearInterval(autoTypeTimerRef.current);
      autoTypeTimerRef.current = null;
    }
  }, [activeChatId, manualCue?.id, choicesKey]);

  useEffect(() => {
    if (activeChatId) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [
    activeChatId,
    currentChatMessages.length,
    activeTypingSender,
    choices.length,
    manualCue?.id,
    pendingChoice?.id,
  ]);

  const runAutoTypeSequence = (targetText: string) => {
    if (autoTypeTimerRef.current !== null) {
      clearInterval(autoTypeTimerRef.current);
      autoTypeTimerRef.current = null;
    }

    setTypingPhase('typing');
    setAutoTypedText('');

    let index = 0;
    autoTypeTimerRef.current = window.setInterval(() => {
      index += 1;
      const slice = targetText.slice(0, index);
      setAutoTypedText(slice);

      const ch = targetText[index - 1];
      if (ch && ch !== ' ' && index % 2 === 1) {
        soundEngine.playKeyTap();
      }

      if (index >= targetText.length) {
        if (autoTypeTimerRef.current !== null) {
          clearInterval(autoTypeTimerRef.current);
          autoTypeTimerRef.current = null;
        }
        setTypingPhase('ready');
      }
    }, 28);
  };

  const handleStartAutoTyping = () => {
    if (!activeChatId || !manualCue || typingPhase !== 'idle') return;
    soundEngine.unlock();
    soundEngine.playTap();
    runAutoTypeSequence(manualCue.text);
  };

  const handlePickChoice = (option: ReplyOption) => {
    if (!activeChatId || typingPhase !== 'idle') return;
    soundEngine.unlock();
    soundEngine.playTap();
    setPendingChoice(option);
    runAutoTypeSequence(option.text);
  };

  const handleManualSend = () => {
    if (!activeChatId || typingPhase !== 'ready') return;

    if (pendingChoice) {
      const chosen = pendingChoice;
      setTypingPhase('idle');
      setAutoTypedText('');
      setPendingChoice(null);
      selectReply(activeChatId, chosen);
      return;
    }

    if (manualCue) {
      const textToSend = autoTypedText || manualCue.text;
      const nextStep = manualCue.nextStepId;
      setTypingPhase('idle');
      setAutoTypedText('');
      commitManualReply(activeChatId, textToSend, nextStep);
    }
  };

  const filteredChats = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return CHAT_ORDER;
    return CHAT_ORDER.filter((id) => {
      const meta = CHAT_ROOMS[id];
      return meta.title.toLowerCase().includes(q);
    });
  }, [searchQuery]);

  // === CHAT LIST VIEW ===
  if (!activeChatId) {
    return (
      <div className="relative w-full h-full bg-white text-slate-950 flex flex-col pt-12 pb-8">
        <div className="w-full flex-1 flex flex-col min-h-0">
          {/* iOS 18 Messages Header + Compose Icon */}
          <div className="px-4 pt-1 pb-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[16px] text-[#007AFF] font-normal">Edit</span>
              <button
                type="button"
                aria-label="Pesan baru"
                onClick={() => {
                  soundEngine.unlock();
                  soundEngine.playTap();
                  setIsComposeOpen(true);
                }}
                className="w-8 h-8 flex items-center justify-end text-[#007AFF] hover:opacity-75 active:opacity-50 cursor-pointer"
              >
                <SquarePen className="w-[21px] h-[21px]" strokeWidth={1.9} />
              </button>
            </div>

            <h1 className="text-[33px] font-bold tracking-tight text-slate-950 leading-tight mt-0.5">
              Messages
            </h1>

            {/* Search bar */}
            <div className="mt-2 relative flex items-center bg-[#767680]/[0.12] rounded-[10px] px-2.5 h-[36px]">
              <Search className="w-4 h-4 text-[#8E8E93] shrink-0 mr-1.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search"
                className="w-full bg-transparent text-[15px] text-slate-900 placeholder:text-[#8E8E93] focus:outline-none"
              />
            </div>
          </div>

          {/* Conversation List with Inset Dividers */}
          <div className="flex-1 overflow-y-auto ios-scroll">
            {filteredChats.map((chatId, idx) => {
              const room = CHAT_ROOMS[chatId];
              const chatMsgs = messages.filter((m) => m.chatId === chatId);
              const lastMsg = chatMsgs[chatMsgs.length - 1];
              const typingSenderId = typingByChat[chatId];
              const unread = unreadByChat[chatId] || 0;

              return (
                <div key={chatId} className="relative">
                  <button
                    type="button"
                    onClick={() => openChat(chatId)}
                    className="w-full text-left pl-2 pr-4 py-2.5 flex items-center gap-2.5 hover:bg-slate-50 active:bg-[#E5E5EA]/60 transition-colors cursor-pointer"
                  >
                    <div className="w-3 flex items-center justify-center shrink-0">
                      {unread > 0 && <span className="w-[10px] h-[10px] rounded-full bg-[#007AFF]" />}
                    </div>

                    {room.isGroup ? (
                      <GroupAvatar size="md" />
                    ) : (
                      <Avatar characterId={room.participantIds[0]} size="md" />
                    )}

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[16px] font-semibold text-slate-950 truncate">
                          {room.title}
                        </span>
                        <div className="flex items-center gap-1 shrink-0">
                          <span className="text-[14px] text-[#8E8E93] tabular-nums">
                            {lastMsg?.timestamp || ''}
                          </span>
                          <ChevronRight className="w-4 h-4 text-[#C7C7CC]" strokeWidth={2.2} />
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 mt-0.5">
                        {typingSenderId ? (
                          <p className="text-[14px] text-[#007AFF] font-medium truncate">
                            {room.isGroup
                              ? `${CHARACTERS[typingSenderId].shortName} sedang mengetik...`
                              : 'sedang mengetik...'}
                          </p>
                        ) : lastMsg ? (
                          <p
                            className={`text-[14px] line-clamp-2 leading-[1.3] ${
                              unread > 0 ? 'text-slate-800 font-medium' : 'text-[#8E8E93]'
                            }`}
                          >
                            {lastMsg.isSystem
                              ? lastMsg.text
                              : lastMsg.senderId === 'adrian'
                              ? lastMsg.text
                              : room.isGroup
                              ? `${CHARACTERS[lastMsg.senderId].shortName}: ${lastMsg.text}`
                              : lastMsg.text}
                          </p>
                        ) : (
                          <p className="text-[14px] text-[#8E8E93]">iMessage</p>
                        )}
                      </div>
                    </div>
                  </button>
                  {idx < filteredChats.length - 1 && (
                    <div className="ml-[74px] mr-0 h-[0.5px] bg-[#C6C6C8]/65" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Compose Contact Picker Sheet */}
        <AnimatePresence>
          {isComposeOpen && (
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="absolute inset-0 z-30 bg-[#F2F2F7] text-slate-950 flex flex-col pt-12"
            >
              <div className="px-4 py-2.5 flex items-center justify-between border-b border-black/10 bg-[#F7F7F7]">
                <span className="w-16" />
                <span className="text-[16px] font-semibold">New Message</span>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setIsComposeOpen(false);
                  }}
                  className="w-16 flex justify-end text-[15.5px] font-medium text-[#007AFF] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-4 space-y-2">
                <p className="text-[12px] font-medium text-[#8E8E93] uppercase tracking-wide px-1">
                  Kontak
                </p>
                <div className="rounded-2xl bg-white divide-y divide-black/6 overflow-hidden">
                  {CHAT_ORDER.map((id) => {
                    const room = CHAT_ROOMS[id];
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => {
                          setIsComposeOpen(false);
                          openChat(id);
                        }}
                        className="w-full px-4 py-3 flex items-center gap-3 text-left hover:bg-slate-50 active:bg-slate-100 cursor-pointer"
                      >
                        {room.isGroup ? (
                          <GroupAvatar size="sm" />
                        ) : (
                          <Avatar characterId={room.participantIds[0]} size="sm" />
                        )}
                        <span className="text-[15.5px] font-medium text-slate-950">
                          {room.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // === CHAT ROOM VIEW ===
  const room = CHAT_ROOMS[activeChatId];
  const otherUnread = totalUnreadMessages - (unreadByChat[activeChatId] || 0);

  return (
    <motion.div
      initial={{ x: 18, opacity: 0.92 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
      className="relative w-full h-full bg-white text-slate-950 flex flex-col"
    >
      {/* Floating Liquid Glass iOS Navigation Header */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 z-20 pt-11 pb-4 px-3.5 bg-gradient-to-b from-white/96 via-white/80 to-transparent flex items-start justify-between">
        <button
          type="button"
          onClick={closeChat}
          aria-label="Kembali"
          className="pointer-events-auto relative w-10 h-10 rounded-full bg-white/82 backdrop-blur-2xl saturate-150 border border-black/[0.06] shadow-[0_4px_18px_rgba(0,0,0,0.08)] flex items-center justify-center text-slate-950 hover:bg-white active:scale-95 transition-all cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5 -ml-0.5" strokeWidth={2.3} />
          {otherUnread > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#007AFF] text-white text-[10.5px] font-bold flex items-center justify-center tabular-nums">
              {otherUnread}
            </span>
          )}
        </button>

        {/* Overlapping Floating Avatar + Glass Name Pill */}
        <div className="pointer-events-auto flex flex-col items-center -mt-0.5">
          <div className="relative z-10 rounded-full ring-2 ring-white shadow-[0_4px_14px_rgba(0,0,0,0.12)]">
            {room.isGroup ? (
              <GroupAvatar size="md" />
            ) : (
              <Avatar characterId={room.participantIds[0]} size="md" />
            )}
          </div>
          <div className="relative z-20 -mt-2 px-3.5 py-1 rounded-full bg-white/90 backdrop-blur-2xl saturate-150 border border-black/[0.06] shadow-[0_4px_16px_rgba(0,0,0,0.08)] flex items-center gap-0.5 max-w-[220px]">
            <span className="text-[14px] font-semibold text-slate-950 truncate leading-tight">
              {room.title}
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-[#8E8E93] shrink-0" strokeWidth={2.3} />
          </div>
        </div>

        <div
          aria-hidden="true"
          className="w-10 h-10 rounded-full bg-white/82 backdrop-blur-2xl saturate-150 border border-black/[0.06] shadow-[0_4px_18px_rgba(0,0,0,0.08)] flex items-center justify-center text-slate-950"
        >
          <Video className="w-[18px] h-[18px]" strokeWidth={1.85} />
        </div>
      </div>

      {/* Scrollable Chat Thread (scrolls behind floating glass header & composer) */}
      <div className="flex-1 overflow-y-auto ios-scroll bg-white">
        <div className="w-full px-3.5 pt-[112px] pb-[104px] flex flex-col">
          {currentChatMessages.map((msg, idx) => {
            const prev = idx > 0 ? currentChatMessages[idx - 1] : null;
            const next = idx < currentChatMessages.length - 1 ? currentChatMessages[idx + 1] : null;

            if (msg.isSystem) {
              return (
                <div key={msg.id} className="text-center py-2.5 px-4">
                  <span className="text-[11.5px] text-[#8E8E93] leading-snug">{msg.text}</span>
                </div>
              );
            }

            const isMe = msg.senderId === 'adrian';
            const isSameSenderAsPrev = !!prev && !prev.isSystem && prev.senderId === msg.senderId;
            const showSenderLabel = room.isGroup && !isMe && !isSameSenderAsPrev;
            const isLastInBurst = !next || next.senderId !== msg.senderId || next.isSystem;
            const hasNpcReplyAfter = currentChatMessages
              .slice(idx + 1)
              .some((later) => later.senderId !== 'adrian' && !later.isSystem);
            const isLatestMeMessage =
              isMe &&
              !currentChatMessages
                .slice(idx + 1)
                .some((later) => later.senderId === 'adrian' && !later.isSystem);

            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} ${
                  idx === 0 ? '' : isSameSenderAsPrev ? 'mt-[3px]' : 'mt-[11px]'
                }`}
              >
                {showSenderLabel && (
                  <span className="text-[12px] font-normal text-[#8E8E93] ml-3.5 mb-[3px]">
                    {CHARACTERS[msg.senderId].shortName}
                  </span>
                )}

                <div
                  className={`flex items-end max-w-[74%] ${
                    isMe ? 'flex-row-reverse' : ''
                  }`}
                >
                  <div
                    className={`relative px-[15px] py-[9px] text-[16px] leading-[1.32] tracking-[-0.01em] break-words rounded-[19px] ${
                      isMe ? 'bg-[#1686FF] text-white' : 'bg-[#E9E9EB] text-black'
                    }`}
                  >
                    <span className="relative z-10">{msg.text}</span>
                    {isLastInBurst && (isMe ? <BubbleTailRight /> : <BubbleTailLeft />)}
                  </div>
                </div>

                {isLastInBurst && isLatestMeMessage && (
                  <span className="text-[11.5px] font-medium text-[#8E8E93] mt-1 mr-1.5 tabular-nums">
                    {hasNpcReplyAfter ? 'Read' : 'Delivered'}
                  </span>
                )}
              </motion.div>
            );
          })}

          {/* Live Typing Indicator with SVG Tail */}
          {activeTypingSender && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-start mt-[11px]"
            >
              {room.isGroup && (
                <span className="text-[12px] text-[#8E8E93] ml-3.5 mb-[3px]">
                  {CHARACTERS[activeTypingSender].shortName}
                </span>
              )}
              <div className="relative bg-[#E9E9EB] px-4 py-3 rounded-[19px] flex items-center gap-1.5">
                <span className="relative z-10 w-2 h-2 rounded-full bg-[#8E8E93] typing-dot-1" />
                <span className="relative z-10 w-2 h-2 rounded-full bg-[#8E8E93] typing-dot-2" />
                <span className="relative z-10 w-2 h-2 rounded-full bg-[#8E8E93] typing-dot-3" />
                <BubbleTailLeft />
              </div>
            </motion.div>
          )}

          <div ref={messagesEndRef} className="h-2" />
        </div>
      </div>

      {/* Floating Liquid Glass Bottom Composer / Critical Choice Drawer */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-white via-white/92 to-transparent px-3.5 pt-4 pb-8">
        <div className="w-full pointer-events-auto">
          {choices.length > 0 && !pendingChoice ? (
            <div className="space-y-2.5">
              <div className="space-y-2">
                {choices.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handlePickChoice(opt)}
                    className="w-full text-left bg-white/95 hover:bg-blue-50/70 active:scale-95 backdrop-blur-2xl border border-black/[0.08] hover:border-[#007AFF]/60 rounded-[18px] px-3.5 py-2.5 shadow-[0_4px_16px_rgba(0,0,0,0.06)] transition-all cursor-pointer"
                  >
                    <span className="text-[13.5px] text-slate-900 leading-snug font-medium">
                      {opt.text}
                    </span>
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-white/92 backdrop-blur-2xl saturate-150 border border-black/[0.06] shadow-[0_4px_18px_rgba(0,0,0,0.08)] text-slate-900 flex items-center justify-center shrink-0">
                  <Plus className="w-5 h-5" strokeWidth={2} />
                </div>
                <div className="flex-1 h-[42px] rounded-full bg-white/92 backdrop-blur-2xl saturate-150 border border-black/[0.07] shadow-[0_4px_18px_rgba(0,0,0,0.08)] pl-4 pr-1.5 flex items-center justify-between gap-2">
                  <span className="text-[15.5px] text-[#C7C7CC] truncate">iMessage</span>
                </div>
              </div>
            </div>
          ) : manualCue || pendingChoice ? (
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-white/92 backdrop-blur-2xl saturate-150 border border-black/[0.06] shadow-[0_4px_18px_rgba(0,0,0,0.08)] text-slate-900 flex items-center justify-center shrink-0">
                <Plus className="w-5 h-5" strokeWidth={2} />
              </div>

              <div
                onClick={() => {
                  if (typingPhase === 'idle' && manualCue) handleStartAutoTyping();
                }}
                className={`relative flex-1 min-h-[42px] rounded-full bg-white/95 backdrop-blur-2xl saturate-150 border pl-4 pr-1.5 py-1.5 overflow-hidden flex items-center justify-between gap-2 transition-all ${
                  typingPhase === 'ready'
                    ? 'border-[#007AFF]/70 shadow-[0_4px_20px_rgba(0,122,255,0.24)]'
                    : typingPhase === 'typing'
                    ? 'border-[#007AFF]/55 shadow-[0_4px_18px_rgba(0,122,255,0.16)]'
                    : 'imessage-cue-glow shadow-[0_4px_18px_rgba(0,0,0,0.08)] cursor-pointer active:scale-[0.99]'
                }`}
              >
                {typingPhase === 'idle' && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-blue-400/24 to-transparent imessage-shimmer-beam"
                  />
                )}

                <div
                  className={`relative z-10 flex-1 min-w-0 text-left text-[15.5px] leading-snug py-0.5 ${
                    typingPhase === 'idle' ? 'text-[#C7C7CC]' : 'text-slate-950'
                  }`}
                >
                  {typingPhase === 'idle' ? (
                    'iMessage'
                  ) : (
                    <>
                      {autoTypedText}
                      {typingPhase === 'typing' && (
                        <span className="inline-block w-[2px] h-4 bg-[#007AFF] align-middle ml-0.5 animate-pulse" />
                      )}
                    </>
                  )}
                </div>

                {autoTypedText.length > 0 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleManualSend();
                    }}
                    disabled={typingPhase !== 'ready'}
                    aria-label="Kirim"
                    className={`relative z-10 w-9 h-[30px] rounded-full flex items-center justify-center shrink-0 transition-all ${
                      typingPhase === 'ready'
                        ? 'bg-[#1686FF] text-white cursor-pointer active:scale-95 shadow-[0_2px_8px_rgba(22,134,255,0.35)] scale-100 opacity-100'
                        : 'bg-[#1686FF]/45 text-white/90 cursor-default scale-95 opacity-85'
                    }`}
                  >
                    <ArrowUp className="w-4 h-4" strokeWidth={2.6} />
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-white/92 backdrop-blur-2xl saturate-150 border border-black/[0.06] shadow-[0_4px_18px_rgba(0,0,0,0.08)] text-slate-900 flex items-center justify-center shrink-0">
                <Plus className="w-5 h-5" strokeWidth={2} />
              </div>
              <div className="flex-1 h-[42px] rounded-full bg-white/92 backdrop-blur-2xl saturate-150 border border-black/[0.07] shadow-[0_4px_18px_rgba(0,0,0,0.08)] pl-4 pr-1.5 flex items-center justify-between gap-2">
                <input
                  type="text"
                  disabled
                  value=""
                  placeholder="iMessage"
                  readOnly
                  className="flex-1 min-w-0 bg-transparent text-[15.5px] text-[#C7C7CC] placeholder:text-[#C7C7CC] focus:outline-none cursor-default"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
