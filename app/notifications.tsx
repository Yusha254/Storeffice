import { Container, ScrollView, View, Text, Card } from "@/components/Themed";
import { Stack } from "expo-router";
import { notifications } from "@/data/sampleData";
import Feather from "@expo/vector-icons/Feather";

export default function NotificationsScreen() {
    return (
        <Container className="flex-1">
            <Stack.Screen options={{ title: "Notifications", headerBackTitle: "Back" }} />
            <ScrollView className="p-4">
                <View className="gap-3">
                    {notifications.map((notification) => (
                        <Card key={notification.id} className={`p-4 rounded-xl border border-border ${notification.read ? 'bg-card opacity-80' : 'bg-card'}`}>
                            <View className="flex-row items-start gap-3">
                                <View className={`w-2 h-2 rounded-full mt-2 ${notification.read ? 'bg-transparent' : 'bg-primary'}`} />
                                <View className="flex-1">
                                    <View className="flex-row justify-between">
                                        <Text className={`font-semibold text-base ${notification.read ? 'text-muted-foreground' : 'text-foreground'}`}>
                                            {notification.title}
                                        </Text>
                                        <Text className="text-xs text-muted-foreground">{notification.time}</Text>
                                    </View>
                                    <Text className="text-muted-foreground mt-1 leading-5">
                                        {notification.message}
                                    </Text>
                                </View>
                            </View>
                        </Card>
                    ))}
                </View>
            </ScrollView>
        </Container>
    );
}
