import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Chat } from "../types";
import Avatar from "./Avatar";

interface ChatListItemProps {
  chat: Chat;
  onPress: () => void;
  onLongPress: () => void;
}

export default function ChatListItem({ chat, onPress, onLongPress }: ChatListItemProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      onLongPress={onLongPress}
      activeOpacity={0.7}
      className="flex-row items-center px-4 py-3 bg-white dark:bg-gray-900"
    >
      <Avatar
        initials={chat.avatarInitials}
        color={chat.avatarColor}
        size={52}
        isOnline={chat.isOnline}
      />
      <View className="flex-1 ml-3 border-b border-gray-100 dark:border-gray-800 pb-3">
        <View className="flex-row items-center justify-between">
          <Text
            className="text-base font-semibold text-gray-900 dark:text-white flex-1 mr-2"
            numberOfLines={1}
          >
            {chat.name}
          </Text>
          <Text
            className={`text-xs ${chat.unreadCount > 0 ? "text-primary font-semibold" : "text-gray-400 dark:text-gray-500"}`}
          >
            {chat.lastMessageTime}
          </Text>
        </View>
        <View className="flex-row items-center justify-between mt-0.5">
          <Text
            className={`text-sm flex-1 mr-2 ${chat.unreadCount > 0 ? "text-gray-800 dark:text-gray-200 font-medium" : "text-gray-400 dark:text-gray-500"}`}
            numberOfLines={1}
          >
            {chat.lastMessage}
          </Text>
          {chat.unreadCount > 0 && (
            <View className="bg-unread-badge rounded-full min-w-[22px] h-[22px] items-center justify-center px-1">
              <Text className="text-white text-xs font-bold">
                {chat.unreadCount > 99 ? "99+" : chat.unreadCount}
              </Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}
