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
          className="w-24 h-24"
        />

        <View className="flex-1 p-3">
          <Text className="font-semibold">{space.name}</Text>

          <View className="flex-row items-center gap-1 mt-1">
            <Feather name="map-pin" size={12} />
            <Text className="text-xs">{space.location}</Text>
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
                />
              </Pressable>
            )}
          </View>
        </View>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden rounded-2xl">
      <Image
        source={{ uri: space.image }}
        className="h-32 w-full m-0"
      />

      <View className="p-3">
        <Text className="font-semibold">{space.name}</Text>

        <View className="flex-row items-center gap-1 mt-1">
          <Feather name="map-pin" size={12} />
          <Text className="text-xs">{space.location}</Text>
        </View>

        <View className="flex-row justify-between mt-2 items-center">
          <Text>
            ⭐ {space.rating ?? "-"}
          </Text>

          <View className="flex-row items-center gap-2">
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
                />
              </Pressable>
            )}
          </View>
        </View>
      </View>
    </Card>
  );
}
