import React from "react";
import { View, Text, Card } from "@/components/Themed";
import { recentActivity } from "@/data/sampleData";
import Feather from "@expo/vector-icons/Feather";

export default function RecentActivity() {
    return (
        <View className="mb-6">
            <View className="flex-row justify-between items-center mb-3">
                <Text className="text-lg font-bold">Recent Activity</Text>
                <Text className="text-primary text-sm">See All</Text>
            </View>

            <View className="gap-3">
                {recentActivity.map((item) => (
                    <Card key={item.id} className="p-3 flex-row items-center gap-3">
                        <View className="w-10 h-10 rounded-full bg-primary/10 items-center justify-center">
                            <Feather
                                name={item.icon as any}
                                size={18}
                                className="text-primary"
                                color="#22c55e"
                            />
                        </View>

                        <View className="flex-1">
                            <Text className="font-semibold">{item.title}</Text>
                            <Text className="text-xs text-muted-foreground" numberOfLines={1}>
                                {item.description}
                            </Text>
                        </View>

                        <Text className="text-xs text-muted-foreground">{item.date}</Text>
                    </Card>
                ))}
            </View>
        </View>
    );
}
