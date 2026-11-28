export type CharacterId = 'adrian' | 'wira' | 'nirmala' | 'nugraha' | 'system';

export type ChatId = 'group' | 'wira' | 'nirmala' | 'nugraha';

export type AppScreen =
  | 'home'
  | 'messages'
  | 'x'
  | 'phone'
  | 'safari'
  | 'photos'
  | 'notes'
  | 'weather'
  | 'settings';

export type BabakNumber = 1 | 2 | 3 | 4;

export interface CharacterProfile {
  id: CharacterId;
  name: string;
  shortName: string;
  role: string;
  handle: string;
  phone: string;
  avatar?: string;
  color: string;
}

export interface ChatMessage {
  id: string;
  chatId: ChatId;
  senderId: CharacterId;
  text: string;
  timestamp: string;
  isSystem?: boolean;
}

export interface AutoReplyCue {
  id: string;
  text: string;
  nextStepId: string;
}

export interface ReplyOption {
  id: string;
  text: string;
  tensionDelta?: number;
  suspicionDelta?: number;
  nextStepId: string;
}

export interface XPost {
  id: string;
  authorName: string;
  handle: string;
  avatarText: string;
  avatarColor: string;
  avatarImg?: string;
  verified?: boolean;
  timeAgo: string;
  content: string;
  hashtag?: string;
  likes: number;
  reposts: number;
  replies: number;
  isBreaking?: boolean;
  babak: BabakNumber;
}

export interface PushNotification {
  id: string;
  app: 'messages' | 'x';
  title: string;
  subtitle?: string;
  body: string;
  targetChatId?: ChatId;
  avatar?: string;
  timestamp: string;
}

export interface StoryQueuedMessage {
  chatId: ChatId;
  senderId: CharacterId;
  text: string;
  timestamp: string;
  typingDelayMs: number;
  isSystem?: boolean;
}

export interface CallLogEntry {
  id: string;
  name: string;
  characterId?: CharacterId;
  phone: string;
  type: 'incoming' | 'outgoing' | 'missed';
  time: string;
  duration?: string;
}
