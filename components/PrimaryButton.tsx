import { Pressable } from "react-native";
import { Text } from "@/components/Themed";
import { PrimaryButtonProps } from "@/interface";

export default function PrimaryButton({ title, onPress }: PrimaryButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      className="py-3 rounded-xl items-center justify-center"
      style={{ backgroundColor: "#22c55e" }}
    >
      <Text className="text-white font-semibold">
        {title}
      </Text>
    </Pressable>
  );
}
