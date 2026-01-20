import { View, Text, Card } from "@/components/Themed";

export default function SpaceAmenities({ list }: { list: string[] }) {
  return (
    <Card className="mb-4">
      <Text className="font-semibold mb-3">
        Amenities
      </Text>

      <View className="flex-row flex-wrap gap-3">
        {list.map((item, i) => (
          <View
            key={i}
            className="flex-row items-center gap-2"
          >
            <View
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: "#22c55e" }}
            />
            <Text>{item}</Text>
          </View>
        ))}
      </View>
    </Card>
  );
}
