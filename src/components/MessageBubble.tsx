import React from "react";
import { View, Text, Image } from "react-native";
import { Message } from "../types";

interface MessageBubbleProps {
  message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isSent = message.isSent;

  return (
    <View className={`flex-row mb-1 mx-3 ${isSent ? "justify-end" : "justify-start"}`}>
      <View
        className={`max-w-[75%] rounded-2xl px-3 py-2 shadow-sm ${
          isSent
            ? "bg-bubble-sent dark:bg-bubble-sent-dark rounded-tr-sm"
            : "bg-bubble-received dark:bg-bubble-received-dark rounded-tl-sm"
        }`}
        style={{
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.08,
          shadowRadius: 2,
          elevation: 1,
        }}
      >
        {message.imageUri ? (
          <View className="rounded-xl overflow-hidden mb-1">
            <Image
              source={{ uri: message.imageUri }}
              className="w-48 h-32 rounded-xl"
              resizeMode="cover"
            />
          </View>
        ) : null}
        {message.text ? (
          <Text className={`text-sm leading-5 ${isSent ? "text-gray-800" : "text-gray-900 dark:text-gray-100"}`}>
            {message.text}
          </Text>
        ) : null}
        <Text
          className={`text-[10px] mt-1 ${
            isSent ? "text-gray-500 text-right" : "text-gray-400 dark:text-gray-500 text-right"
          }`}
        >
          {message.timestamp}
          {isSent && "  ✓✓"}
        </Text>
      </View>
    </View>
  );
}
