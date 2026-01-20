import { View, Text, Card } from "@/components/Themed";
import { quickActions } from "@/data/sampleData";
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function QuickActions() {
  return (
    <View className="pb-10">
      <Text className="font-bold mb-3">Quick Actions</Text>

      <View className="flex-row justify-between">
        {quickActions.map((action, i) => {
          return (
            <Card
              key={i}
              className="flex-1 mx-1 items-center"
            >
              <View 
                className="rounded-lg w-12 h-12 items-center justify-center mb-2"
                lightColor="#22c55e"
                darkColor="#22c55e"
              >
                <FontAwesome name={action.icon} size={18} color="#fff" />
              </View>
              <Text className="text-xs font-medium">
                {action.label}
              </Text>
            </Card>
          );
        })}
      </View>
    </View>
  );
}
