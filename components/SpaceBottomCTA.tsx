import { View, Text, Card } from "@/components/Themed";
import PrimaryButton from "@/components/PrimaryButton";

export default function SpaceBottomCTA({ price }: { price: string }) {
  return (
    <View className="py-4">
      <Card>
        <View className="flex-row items-center gap-3">

          <View className="flex-1">
            <Text className="text-xs opacity-70">
              Total Price
            </Text>
            <Text
              lightColor="#22c55e"
              darkColor="#4ade80"
              className="text-xl font-bold"
            >
              {price}
            </Text>
          </View>

          <View className="flex-1">
            <PrimaryButton title="Add to Cart" />
          </View>

        </View>
      </Card>
    </View>
  );
}
