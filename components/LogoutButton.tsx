// components/LogoutButton.tsx
import { Text, Card } from "@/components/Themed";
import { Pressable } from "react-native";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

export default function LogoutButton() {
  return (
    <Pressable className="my-10">
      <Card
        lightColor="#FEE2E2"
        darkColor="#450A0A"
        className="flex-row items-center justify-center gap-3 border"
        lightBorderColor="#ef444433"
        darkBorderColor="#ef444433"
      >
        <MaterialIcons
          name="logout"
          size={18}
          color="#DC2626"
        />

        <Text
          lightColor="#DC2626"
          darkColor="#FCA5A5"
          className="font-medium"
        >
          Logout
        </Text>
      </Card>
    </Pressable>
  );
}
