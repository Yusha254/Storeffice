// components/ProfileInfoCard.tsx
import { View, Text, Card } from "@/components/Themed";
import { Image } from "react-native";

export default function ProfileInfoCard() {
  return (
    <Card className="p-5 mb-4">
      <View className="flex-row items-center gap-4">

        <Image
          source={{ uri: "https://images.unsplash.com/photo-1560250097-0b93528c311a" }}
          className="w-16 h-16 rounded-full border border-green-500"
        />

        <View className="flex-1">
          <Text className="font-semibold">
            Sarah Anderson
          </Text>

          <Text className="text-sm opacity-70">
            sarah.anderson@email.com
          </Text>

          <Text 
            className="text-primary text-sm mt-1"
            lightColor="#16a34a"
            darkColor="#16a34a"
          >
            Edit Profile
          </Text>
        </View>
      </View>
    </Card>
  );
}
