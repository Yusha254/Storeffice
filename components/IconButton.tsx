import { Card } from "@/components/Themed";
import { Pressable } from "react-native";
import { IconButtonProps } from "@/interface";

export default function IconButton({ onPress, children }: IconButtonProps) {
  return (
    <Pressable onPress={onPress}>
      <Card
        lightColor="#ffffffee"
        darkColor="#064e3bee"
        className="w-10 h-10 items-center justify-center"
      >
        {children}
      </Card>
    </Pressable>
  );
}
