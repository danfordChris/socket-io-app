import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Modal,
  Alert,
  StatusBar,
  SafeAreaView,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ChatListItem from "../components/ChatListItem";
import SearchBar from "../components/SearchBar";
import { Chat } from "../types";
import { DUMMY_CHATS } from "../data/dummyData";

export default function ChatsScreen() {
  const [chats, setChats] = useState<Chat[]>(DUMMY_CHATS);
  const [search, setSearch] = useState("");
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const [menuVisible, setMenuVisible] = useState(false);
  const insets = useSafeAreaInsets();

  const filteredChats = search.trim()
    ? chats.filter(
        (c) =>
          c.name.toLowerCase().includes(search.toLowerCase()) ||
          c.lastMessage.toLowerCase().includes(search.toLowerCase())
      )
    : chats;

  const handleLongPress = useCallback((chat: Chat) => {
    setSelectedChat(chat);
    setMenuVisible(true);
  }, []);

  const handleDelete = useCallback(() => {
    if (!selectedChat) return;
    setMenuVisible(false);
    Alert.alert("Delete Chat", `Delete conversation with ${selectedChat.name}?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => setChats((prev) => prev.filter((c) => c.id !== selectedChat.id)),
      },
    ]);
  }, [selectedChat]);

  const handleArchive = useCallback(() => {
    if (!selectedChat) return;
    setMenuVisible(false);
    Alert.alert("Archived", `"${selectedChat.name}" has been archived.`);
  }, [selectedChat]);

  return (
    <View className="flex-1 bg-white dark:bg-gray-900">
      <StatusBar barStyle="light-content" backgroundColor="#075E54" />

      {/* Custom Header */}
      <View
        style={{ paddingTop: insets.top }}
        className="bg-primary px-4 pb-3"
      >
        <View className="flex-row items-center justify-between mt-2">
          <Text className="text-white text-xl font-bold">ChatApp</Text>
          <View className="flex-row gap-4">
            <TouchableOpacity hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <Ionicons name="camera-outline" size={24} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <Ionicons name="ellipsis-vertical" size={24} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Search Bar */}
      <SearchBar value={search} onChangeText={setSearch} placeholder="Search chats..." />

      {/* Chat List */}
      <FlatList
        data={filteredChats}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ChatListItem
            chat={item}
            onPress={() => router.push({ pathname: "/chat/[id]", params: { id: item.id } })}
            onLongPress={() => handleLongPress(item)}
          />
        )}
        ListEmptyComponent={
          <View className="flex-1 items-center justify-center py-24">
            <Text className="text-5xl mb-4">💬</Text>
            <Text className="text-gray-400 dark:text-gray-500 text-base">No chats found</Text>
          </View>
        }
        showsVerticalScrollIndicator={false}
      />

      {/* New Chat FAB */}
      <TouchableOpacity
        style={{ bottom: insets.bottom + 20 }}
        className="absolute right-5 w-14 h-14 rounded-full bg-primary items-center justify-center shadow-lg"
        onPress={() => Alert.alert("New Chat", "Coming soon!")}
        activeOpacity={0.85}
      >
        <Ionicons name="chatbubble-ellipses-outline" size={26} color="#fff" />
      </TouchableOpacity>

      {/* Long-press Context Menu */}
      <Modal
        visible={menuVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        <TouchableOpacity
          className="flex-1 bg-black/50 justify-end"
          activeOpacity={1}
          onPress={() => setMenuVisible(false)}
        >
          <SafeAreaView className="bg-white dark:bg-gray-800 rounded-t-2xl overflow-hidden">
            {selectedChat && (
              <View className="p-4 border-b border-gray-100 dark:border-gray-700">
                <Text className="text-base font-semibold text-gray-900 dark:text-white">
                  {selectedChat.name}
                </Text>
              </View>
            )}
            <TouchableOpacity
              className="flex-row items-center px-6 py-4 gap-4"
              onPress={handleArchive}
            >
              <Ionicons name="archive-outline" size={22} color="#075E54" />
              <Text className="text-base text-gray-800 dark:text-gray-100">Archive Chat</Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="flex-row items-center px-6 py-4 gap-4"
              onPress={handleDelete}
            >
              <Ionicons name="trash-outline" size={22} color="#EF4444" />
              <Text className="text-base text-red-500">Delete Chat</Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="flex-row items-center px-6 py-4 mb-2 gap-4"
              onPress={() => setMenuVisible(false)}
            >
              <Ionicons name="close-circle-outline" size={22} color="#9CA3AF" />
              <Text className="text-base text-gray-400">Cancel</Text>
            </TouchableOpacity>
          </SafeAreaView>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}
