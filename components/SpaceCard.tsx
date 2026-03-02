import { View, Text, Card } from "@/components/Themed";
import Feather from "@expo/vector-icons/Feather";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Image, Pressable } from "react-native";
import { SpaceCardProps } from "@/interface";

export default function SpaceCard({
  space,
  compact,
  showAction = false,
  actionActive = false,
  onActionPress,
}: SpaceCardProps) {
  if (compact) {
    return (
      <Card className="flex-row overflow-hidden">
        <Image
          source={{ uri: space.image }}
          className="w-24 h-24 rounded-lg"
        />

        <View className="flex-1 p-3 pt-1">
          <Text className="font-semibold text-lg">{space.name}</Text>

          <View className="flex-row items-center gap-1 mt-1">
            <Feather name="map-pin" size={12} className="text-muted-foreground" />
            <Text className="text-xs text-muted-foreground">{space.location}</Text>
          </View>

          <View className="flex-row justify-between items-center mt-2">
            <Text className="text-primary font-bold">
              {space.price}
            </Text>

            {showAction && (
              <Pressable
                onPress={onActionPress}
                className={`
                  w-8 h-8 rounded-lg items-center justify-center
                  ${actionActive
                    ? "bg-primary"
                    : "bg-muted"}
                `}
              >
                <FontAwesome
                  name="shopping-bag"
                  size={14}
                  color={actionActive ? "white" : "black"}
                />
              </Pressable>
            )}
          </View>
        </View>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden rounded-2xl p-0 border border-border bg-card">
      <View className="relative">
        <Image
          source={{ uri: space.image }}
          className="h-40 w-full"
        />
        {/* Banner showing type */}
        <View className="absolute top-3 left-3 bg-black/60 px-3 py-1 rounded-full">
          <Text className="text-white text-xs font-semibold capitalize">
            {space.type}
          </Text>
        </View>
      </View>

      <View className="p-3 gap-2">
        <View className="flex-row justify-between items-start">
          <Text className="font-semibold text-lg flex-1 mr-2">{space.name}</Text>
          <View className="flex-row items-center gap-1 bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded-lg">
            <FontAwesome name="star" size={12} color="#22c55e" />
            <Text className="text-xs font-bold text-green-700 dark:text-green-400">
              {space.rating}
            </Text>
          </View>
        </View>

        <View className="flex-row items-center gap-1">
          <Feather name="map-pin" size={14} className="text-muted-foreground" />
          <Text className="text-sm text-muted-foreground">{space.location}</Text>
        </View>

        <View className="flex-row items-center gap-2">
          <Feather name="activity" size={14} className="text-muted-foreground" />
          <Text className="text-xs text-muted-foreground">
            {space.traffic}
          </Text>
        </View>

        <View className="flex-row justify-between mt-2 items-center pt-3 border-t border-border">
          <Text className="text-primary font-bold text-base">
            {space.price}
          </Text>

          {showAction && (
            <Pressable
              onPress={onActionPress}
              className={`
                  w-8 h-8 rounded-lg items-center justify-center
                  ${actionActive
                  ? "bg-primary"
                  : "bg-muted"}
                `}
            >
              <FontAwesome
                name="shopping-bag"
                size={14}
                color={actionActive ? "white" : "black"}
              />
            </Pressable>
          )}
        </View>
      </View>
    </Card>
  );
}
