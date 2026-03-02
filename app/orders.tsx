import { Container, ScrollView, View, Text, Card } from "@/components/Themed";
import { Stack } from "expo-router";
import { myOrders } from "@/data/sampleData";
import Feather from "@expo/vector-icons/Feather";

export default function OrdersScreen() {
    return (
        <Container className="flex-1">
            <Stack.Screen options={{ title: "My Orders", headerBackTitle: "Back" }} />
            <ScrollView className="p-4">
                <View className="gap-4">
                    {myOrders.map((order) => (
                        <Card key={order.id} className="p-4 rounded-xl border border-border bg-card">
                            <View className="flex-row justify-between items-center mb-2">
                                <Text className="font-bold text-lg">{order.id}</Text>
                                <Text className="text-xs text-muted-foreground">{order.date}</Text>
                            </View>
                            <View className="flex-row justify-between items-center mb-2">
                                <Text className="text-muted-foreground">{order.items} Items</Text>
                                <Text className="font-bold text-lg">{order.total}</Text>
                            </View>
                            <View className="flex-row items-center gap-2 mt-2 pt-2 border-t border-border">
                                <Feather name="package" size={16} color="gray" />
                                <Text className="text-sm font-medium">{order.status}</Text>
                            </View>
                        </Card>
                    ))}
                </View>
            </ScrollView>
        </Container>
    );
}
