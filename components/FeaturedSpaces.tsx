import { Image, Pressable } from "react-native";
import { View, Text, Card } from "@/components/Themed";
import { featuredSpaces } from "@/data/sampleData";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from "expo-router";

export default function FeaturedSpaces() {
  const router = useRouter();

  return (
    <View>
      <View className="flex-row justify-between my-3">
        <Text className="font-bold">Featured Spaces</Text>
        <Text lightColor="#16a34a" darkColor="#16a34a">View all</Text>
      </View>

      {featuredSpaces.slice(0, 2).map((space) => (
        <Pressable
          key={space.id}
          onPress={() => router.push({
            pathname: "/spaces/[id]",
            params: { id: String(space.id) },
          })}
        >
            <Card className="mb-3">
                <View className="flex-row">
                    <Image
                        source={{ uri: space.image }}
                        className="w-24 h-24 rounded-xl"
                    />

                    <View className="flex-1 ml-3">
                        <View className="flex-row justify-between">
                            <View>
                                <Text className="font-semibold">
                                    {space.name}
                                </Text>
                                <Text className="text-xs opacity-70">
                                    {space.location}
                                </Text>
                            </View>
                            <FontAwesome name="chevron-right" size={16} color="black" />
                        </View>

                        <View className="flex-row items-center mt-2">
                            <Text 
                                className="text-xs bg-green-100 px-2 py-1 rounded-full"
                                lightColor="#15803d"
                                darkColor="#15803d"
                            >
                                {space.type}
                            </Text>

                            <View className="flex-row items-center ml-3">
                                <Ionicons name="trending-up-outline" size={12} color="black" />
                                <Text className="text-xs ml-1">
                                    {space.traffic}
                                </Text>
                            </View>
                        </View>

                        <Text 
                            className="font-bold mt-2"
                            lightColor="#16a34a"
                            darkColor="#16a34a"
                        >
                            {space.price}
                        </Text>
                    </View>
                </View>
            </Card>
        </Pressable>
      ))}
    </View>
  );
}
