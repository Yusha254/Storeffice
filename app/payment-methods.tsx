import { Container, ScrollView, View, Text, Card } from "@/components/Themed";
import { Stack } from "expo-router";
import { paymentMethods } from "@/data/sampleData";
import Feather from "@expo/vector-icons/Feather";
import FontAwesome from "@expo/vector-icons/FontAwesome";

export default function PaymentMethodsScreen() {
    return (
        <Container className="flex-1">
            <Stack.Screen options={{ title: "Payment Methods", headerBackTitle: "Back" }} />
            <ScrollView className="p-4">
                <View className="gap-4">
                    {paymentMethods.map((method) => (
                        <Card key={method.id} className="p-4 rounded-xl border border-border bg-card flex-row items-center gap-4">
                            <View className="w-12 h-12 bg-muted rounded-full items-center justify-center">
                                <Feather name={method.icon as any} size={20} color="gray" />
                            </View>
                            <View className="flex-1">
                                <Text className="font-semibold text-lg">{method.type}</Text>
                                <Text className="text-muted-foreground">{method.details}</Text>
                            </View>
                            {method.isDefault && (
                                <View className="bg-primary/10 px-2 py-1 rounded-md">
                                    <Text className="text-xs text-primary font-bold">Default</Text>
                                </View>
                            )}
                        </Card>
                    ))}

                    <Card className="p-4 rounded-xl border border-dashed border-border bg-transparent flex-row items-center justify-center gap-2">
                        <Feather name="plus" size={20} className="text-muted-foreground" />
                        <Text className="text-muted-foreground font-medium">Add New Payment Method</Text>
                    </Card>
                </View>
            </ScrollView>
        </Container>
    );
}
