import React from "react";
import { View, Text } from "react-native";

interface AvatarProps {
  initials: string;
  color: string;
  size?: number;
  isOnline?: boolean;
}

export default function Avatar({ initials, color, size = 48, isOnline = false }: AvatarProps) {
  const fontSize = Math.round(size * 0.38);
  return (
    <View className="relative">
      <View
        style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: color }}
        className="items-center justify-center"
      >
        <Text style={{ fontSize, color: "#fff", fontWeight: "700" }}>{initials}</Text>
      </View>
      {isOnline && (
        <View
          style={{
            width: size * 0.28,
            height: size * 0.28,
            borderRadius: (size * 0.28) / 2,
            bottom: 1,
            right: 1,
          }}
          className="absolute bg-green-400 border-2 border-white dark:border-gray-900"
        />
      )}
    </View>
  );
}
