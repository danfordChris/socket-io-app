import React, { useEffect, useRef } from "react";
import { View, Text, Animated, StatusBar } from "react-native";
import { router } from "expo-router";

export default function SplashScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    // Fade-in + scale up
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 80,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();

    // After 2.2s, fade out then navigate
    const timer = setTimeout(() => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start(() => {
        router.replace("/chats");
      });
    }, 2200);

    return () => clearTimeout(timer);
  }, [fadeAnim, scaleAnim]);

  return (
    <View className="flex-1 items-center justify-center bg-primary">
      <StatusBar barStyle="light-content" backgroundColor="#075E54" />
      <Animated.View
        style={{ opacity: fadeAnim, transform: [{ scale: scaleAnim }] }}
        className="items-center"
      >
        {/* Logo circle */}
        <View className="w-28 h-28 rounded-full bg-white/20 items-center justify-center mb-6">
          <View className="w-20 h-20 rounded-full bg-white items-center justify-center">
            <Text style={{ fontSize: 38 }}>💬</Text>
          </View>
        </View>

        <Text className="text-white text-3xl font-bold tracking-wide">ChatApp</Text>
        <Text className="text-white/70 text-base mt-1">Stay connected</Text>
      </Animated.View>

      <Animated.View style={{ opacity: fadeAnim }} className="absolute bottom-16 items-center">
        <Text className="text-white/50 text-xs">Loading...</Text>
        <View className="mt-3 flex-row gap-1">
          {[0, 1, 2].map((i) => (
            <View key={i} className="w-1.5 h-1.5 rounded-full bg-white/40" />
          ))}
        </View>
      </Animated.View>
    </View>
  );
}