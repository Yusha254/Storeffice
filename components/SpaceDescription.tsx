import { Card, Text } from "@/components/Themed";
import { SpaceDescriptionProps } from "@/interface";



export default function SpaceDescription({ space }: SpaceDescriptionProps) {
  return (
    <Card className="mb-4">
      <Text className="font-semibold mb-2">
        Description
      </Text>

      <Text className="text-sm opacity-70 leading-relaxed">
        {space.description}
      </Text>
    </Card>
  );
}
