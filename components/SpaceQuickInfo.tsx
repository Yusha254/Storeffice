import { View, Text, Card } from "@/components/Themed";
import Feather from "@expo/vector-icons/Feather";
import { SpaceQuickInfoProps } from "@/interface";


export default function SpaceQuickInfo({ space }: SpaceQuickInfoProps) {
  return (
    <View className="flex-row gap-3 mb-4">

      <Card className="flex-1 items-center">
        <Feather name="home" size={18} />
        <Text className="text-xs opacity-70">Type</Text>
        <Text className="font-semibold capitalize">
          {space.type}
        </Text>
      </Card>

      <Card className="flex-1 items-center">
        <Feather name="maximize" size={18} />
        <Text className="text-xs opacity-70">Size</Text>
        <Text className="font-semibold">
          {space.size}
        </Text>
      </Card>

      <Card
        lightColor="#22c55e"
        darkColor="#15803d"
        className="flex-1 items-center"
      >
        <Text className="text-xs text-white">Price</Text>
        <Text className="text-lg font-bold text-white">
          {space.price}
        </Text>
      </Card>

    </View>
  );
}
