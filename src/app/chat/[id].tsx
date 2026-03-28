import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Alert,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import MessageBubble from "../../components/MessageBubble";
import Avatar from "../../components/Avatar";
import { Message } from "../../types";
import { DUMMY_CHATS } from "../../data/dummyData";

export default function ChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const chat = DUMMY_CHATS.find((c) => c.id === id);
  const [messages, setMessages] = useState<Message[]>(chat?.messages ?? []);
  const [inputText, setInputText] = useState("");
  const flatListRef = useRef<FlatList<Message>>(null);
  const insets = useSafeAreaInsets();

  // Scroll to latest message
  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages]);

  const sendMessage = useCallback(() => {
    const text = inputText.trim();
    if (!text) return;
    const newMsg: Message = {
      id: `msg_${Date.now()}`,
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      isSent: true,
    };
    setMessages((prev) => [...prev, newMsg]);
    setInputText("");
  }, [inputText]);

  if (!chat) {
    return (
      <View className="flex-1 items-center justify-center bg-white dark:bg-gray-900">
        <Text className="text-gray-400 text-base">Chat not found.</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-chat-bg dark:bg-chat-bg-dark">
      <StatusBar barStyle="light-content" backgroundColor="#075E54" />

      {/* Header */}
      <View
        style={{ paddingTop: insets.top }}
        className="bg-primary flex-row items-center px-2 pb-3"
      >
        <TouchableOpacity
          onPress={() => router.back()}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          className="p-2"
        >
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Avatar initials={chat.avatarInitials} color={chat.avatarColor} size={38} isOnline={chat.isOnline} />
        <View className="flex-1 ml-3">
          <Text className="text-white font-semibold text-base" numberOfLines={1}>
            {chat.name}
          </Text>
          <Text className="text-white/70 text-xs">{chat.isOnline ? "online" : "last seen recently"}</Text>
        </View>
        <View className="flex-row gap-3">
          <TouchableOpacity hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }} className="p-2">
            <Ionicons name="videocam-outline" size={24} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }} className="p-2">
            <Ionicons name="call-outline" size={24} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }} className="p-2">
            <Ionicons name="ellipsis-vertical" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Messages */}
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={0}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <MessageBubble message={item} />}
          contentContainerStyle={{ paddingVertical: 12 }}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: false })}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View className="flex-1 items-center justify-center py-24">
              <Text className="text-gray-400 dark:text-gray-500">No messages yet. Say hi! 👋</Text>
            </View>
          }
        />

        {/* Input Bar */}
        <View
          style={{ paddingBottom: insets.bottom || 8 }}
          className="flex-row items-end px-2 pt-2 pb-2 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800"
        >
          <TouchableOpacity
            className="p-2 mr-1"
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            onPress={() => Alert.alert("Emoji", "Emoji picker coming soon!")}
          >
            <Ionicons name="happy-outline" size={26} color="#9CA3AF" />
          </TouchableOpacity>

          <TextInput
            value={inputText}
            onChangeText={setInputText}
            placeholder="Type a message..."
            placeholderTextColor="#9CA3AF"
            multiline
            className="flex-1 bg-gray-100 dark:bg-gray-800 rounded-2xl px-4 py-2 text-sm text-gray-900 dark:text-white max-h-28"
            returnKeyType="default"
          />

          <TouchableOpacity
            className="p-2 ml-1"
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            onPress={() => Alert.alert("Attachment", "Image picker coming soon!")}
          >
            <Ionicons name="attach" size={26} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity
            className={`ml-1 w-11 h-11 rounded-full items-center justify-center ${
              inputText.trim() ? "bg-primary" : "bg-primary/60"
            }`}
            onPress={sendMessage}
            disabled={!inputText.trim()}
          >
            <Ionicons
              name={inputText.trim() ? "send" : "mic-outline"}
              size={20}
              color="#fff"
            />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}
