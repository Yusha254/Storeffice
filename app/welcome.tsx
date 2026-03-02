import React from 'react';
import { Pressable } from 'react-native';
import { View, Text, Container } from '@/components/Themed';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

interface WelcomeScreenProps {
  onAuth: () => void;
}

export default function WelcomeScreen({ onAuth }: WelcomeScreenProps) {
  return (
    <Container
      className="flex-1"
      lightColor="#E8F5E9"
      darkColor="#0f1f14"
    >
      {/* Main content */}
      <View className="flex-1 items-center justify-center px-6 py-12">

        {/* Logo wrapper */}
        <View
          className="w-32 h-32 rounded-3xl items-center justify-center mb-6"
          lightColor="#C8E6C9"
          darkColor="#1b3a2a"
        >
          <View className="flex-row flex-wrap w-24">

            {/* Tile 1 */}
            <View
              className="w-10 h-10 rounded-lg items-center justify-center m-1"
              lightColor="#ffffff"
              darkColor="#2a5a3e"
            >
              <MaterialCommunityIcons
                name="office-building"
                size={22}
              />
            </View>

            {/* Tile 2 */}
            <View
              className="w-10 h-10 rounded-lg items-center justify-center m-1"
              lightColor="#E8F5E9"
              darkColor="#2f6b4b"
            >
              <Ionicons name="cube-outline" size={22} />
            </View>

            {/* Tile 3 */}
            <View
              className="w-10 h-10 rounded-lg items-center justify-center m-1"
              lightColor="#E8F5E9"
              darkColor="#2f6b4b"
            >
              <Ionicons name="storefront-outline" size={22} />
            </View>

            {/* Tile 4 */}
            <View
              className="w-10 h-10 rounded-lg m-1"
              lightColor="#ffffff"
              darkColor="#2a5a3e"
            />
          </View>
        </View>

        {/* Title */}
        <Text className="text-4xl font-bold mb-3 text-center">
          Storeffice
        </Text>

        <Text
          className="text-lg text-center mb-12 max-w-sm"
          lightColor="#2e7d32"
          darkColor="#a5d6a7"
        >
          Your all-in-one marketplace for office spaces, storage, and products
        </Text>

        {/* Features */}
        <View className="w-full max-w-sm space-y-4">

          {/* Feature */}
          <Feature
            icon={<MaterialCommunityIcons name="office-building" size={22} />}
            title="Office Bookings"
            desc="Find and book premium office spaces"
          />

          <Feature
            icon={<Ionicons name="cube-outline" size={22} />}
            title="Storage Rentals"
            desc="Secure storage solutions for your needs"
          />

          <Feature
            icon={<Ionicons name="storefront-outline" size={22} />}
            title="Product Marketplace"
            desc="Shop office supplies and equipment"
          />
        </View>
      </View>

      {/* CTA */}
      <View className="px-6 pb-8">
        <Pressable
          onPress={onAuth}
          className="w-full py-4 rounded-2xl"
        >
          <View
            className="w-full py-4 rounded-2xl"
            lightColor="#ffffff"
            darkColor="#1b3a2a"
          >
            <Text
              className="font-semibold text-center text-lg"
              lightColor="#2e7d32"
              darkColor="#c8e6c9"
            >
              Get Started
            </Text>
          </View>
        </Pressable>
      </View>
    </Container>
  );
}

/* ---------------------------------- */

function Feature({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <View className="flex-row items-start space-x-4">

      <View
        className="w-12 h-12 rounded-2xl items-center justify-center"
        lightColor="#A5D6A7"
        darkColor="#1b3a2a"
      >
        {icon}
      </View>

      <View>
        <Text className="font-semibold mb-1">
          {title}
        </Text>

        <Text
          className="text-sm"
          lightColor="#388E3C"
          darkColor="#a5d6a7"
        >
          {desc}
        </Text>
      </View>
    </View>
  );
}
