import { Container, ScrollView, View, Text, Card } from "@/components/Themed";
import { Stack } from "expo-router";
import { myBookings } from "@/data/sampleData";
import { Image } from "react-native";
import Feather from "@expo/vector-icons/Feather";
import IconButton from "@/components/IconButton";

export default function BookingsScreen({
    onBack,
}: {
    onBack: () => void;
}) {
    return (
        <Container className="flex-1">
            <IconButton onPress={onBack}>
                <Feather name="arrow-left" size={20} />
            </IconButton>
            <ScrollView className="p-4">
                <View className="gap-4">
                    {myBookings.map((booking) => (
                        <Card key={booking.id} className="p-0 overflow-hidden rounded-xl border border-border bg-card">
                            <View className="flex-row">
                                <Image source={{ uri: booking.image }} className="w-24 h-24" />
                                <View className="flex-1 p-3 justify-between">
                                    <View>
                                        <Text className="font-semibold text-lg" numberOfLines={1}>
                                            {booking.spaceName}
                                        </Text>
                                        <View className="flex-row items-center gap-1 mt-1">
                                            <Feather name="map-pin" size={12} color="gray" />
                                            <Text className="text-xs text-muted-foreground">{booking.location}</Text>
                                        </View>
                                    </View>
                                    <View className="flex-row justify-between items-center">
                                        <Text className="text-primary font-bold">{booking.price}</Text>
                                        <View className={`px-2 py-1 rounded-md ${booking.status === 'Active' ? 'bg-green-100 dark:bg-green-900' : 'bg-gray-100 dark:bg-gray-800'}`}>
                                            <Text className={`text-xs ${booking.status === 'Active' ? 'text-green-700 dark:text-green-300' : 'text-gray-700 dark:text-gray-300'}`}>
                                                {booking.status}
                                            </Text>
                                        </View>
                                    </View>
                                </View>
                            </View>
                        </Card>
                    ))}
                </View>
            </ScrollView>
        </Container>
    );
}
