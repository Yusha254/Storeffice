// components/ProfileActionRow.tsx
import { View, Text, Card } from "@/components/Themed";
import { Pressable, Switch } from "react-native";
import Feather from "@expo/vector-icons/Feather";
import { ProfileActionRowProps } from "@/interface";

export default function ProfileActionRow({
  label,
  icon,
  badge,
  showToggle,
  toggleValue,
  onToggle,
  onPress
}: ProfileActionRowProps) {
  return (
    <Pressable onPress={onPress}>
      <Card className="mb-2 flex-row items-center justify-between">
        
        {/* LEFT */}
        <View className="flex-row items-center gap-3">
          <View
            lightColor="#DCFCE7"
            darkColor="#14532D"
            className="w-10 h-10 rounded-full items-center justify-center"
          >
            {icon}
          </View>

          <Text className="font-medium">
            {label}
          </Text>
        </View>

        {/* RIGHT */}
        {showToggle ? (
          <Switch
            value={toggleValue}
            onValueChange={onToggle}
          />
        ) : (
          <View className="flex-row items-center gap-2">
            
            {badge && (
              <View
                lightColor="#16A34A"
                darkColor="#22C55E"
                className="px-2 py-1 rounded-full"
              >
                <Text
                  lightColor="#ffffff"
                  darkColor="#052E16"
                  className="text-xs"
                >
                  {badge}
                </Text>
              </View>
            )}

            <Feather
              name="chevron-right"
              size={18}
              color="#9CA3AF"
            />
          </View>
        )}

      </Card>
    </Pressable>
  );
}
