import { View, Text, Card } from "@/components/Themed";
import { StatsGridProps } from "@/interface";
import FontAwesome from '@expo/vector-icons/FontAwesome';

// 1. Define our "Fun Green" palette
const GREEN_SHADES = [
  "#22c55e", // Standard Green (Emerald)
  "#84cc16", // Punchy Lime
  "#10b981", // Deep Emerald/Teal
  "#4ade80", // Soft Mint
];

export default function StatsGrid({
  data,
  showIcons = true,
}: StatsGridProps) {
  return (
    <View className="flex-row justify-between my-3">
      {data.map((stat, i) => {
        // 2. Pick a color based on the current index
        const iconBgColor = GREEN_SHADES[i % GREEN_SHADES.length];

        return (
          <Card
            key={i}
            className={`flex-1 mx-1 items-center ${
              !showIcons ? "py-4" : ""
            }`}
          >
            {/* ICON */}
            {showIcons && stat.icon && (
              <View
                className="w-10 h-10 rounded-2xl items-center justify-center mb-2"
                // 3. Apply the dynamic color here
                style={{ backgroundColor: iconBgColor }} 
                lightColor={iconBgColor}
                darkColor={iconBgColor}
              >
                <FontAwesome name={stat.icon as any} size={18} color="#fff" />
              </View>
            )}

            {/* VALUE */}
            <Text
              className={`text-lg font-bold ${
                !showIcons ? "mt-2" : ""
              }`}
            >
              {stat.value}
            </Text>

            {/* LABEL */}
            <Text className="text-xs opacity-70">
              {stat.label}
            </Text>
          </Card>
        );
      })}
    </View>
  );
}