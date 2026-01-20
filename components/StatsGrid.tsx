//how then do i use the icon in this component for example

import { View, Text, Card } from "@/components/Themed";
import { customerStats } from "@/data/sampleData";
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function StatsGrid() {
  return (
    <View className="flex-row justify-between my-3">
      {customerStats.map((stat, i) => {
        return (
          <Card key={i} className="flex-1 mx-1 items-center">
            <View 
                className="w-10 h-10 rounded-2xl items-center justify-center mb-2"
                lightColor="#22c55e"
                darkColor="#22c55e"
            >
              <FontAwesome name={stat.icon} size={18} color="#fff" />
            </View>
            <Text className="text-lg font-bold">
              {stat.value}
            </Text>
            <Text className="text-xs opacity-70">
              {stat.label}
            </Text>
          </Card>
        );
      })}
    </View>
  );
}
