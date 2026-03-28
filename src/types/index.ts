export interface Message {
  id: string;
  text?: string;
  imageUri?: string;
  timestamp: string;
  isSent: boolean;
}

export interface Chat {
  id: string;
  name: string;
  avatarColor: string;
  avatarInitials: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  isOnline: boolean;
  messages: Message[];
}
