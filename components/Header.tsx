import FontAwesome from '@expo/vector-icons/FontAwesome';
import { View, Text, Card } from "@/components/Themed";
import { Pressable } from 'react-native';
import { HeaderProps } from '@/interface';


export default function Header({   
  title,
  subtitle,
  showRoleSwitch,
  showNotifications,
  showCart = false,
  cartCount = 0,
  onCartPress, }: HeaderProps) {
  return (
    <View className="flex-row items-center justify-between mb-6">
      <View>
        <Text className="text-2xl font-bold">{title}</Text>
        <Text className="text-sm opacity-70">
          {subtitle}
        </Text>
      </View>

      <View className="flex-row gap-3">
          {showRoleSwitch && (
            <Pressable>
              <Text>Role</Text>
            </Pressable>
          )}
          {showNotifications && (
            <Card className="p-3 rounded-full">
                <FontAwesome name="bell" size={18} color="black" />
                <View className="absolute top-1 right-1 w-2 h-2 bg-green-500 rounded-full" />
            </Card>
          )}
          {showCart && (
            <Pressable onPress={onCartPress}>
                <Card className="p-3 rounded-full relative">
                    <FontAwesome name="shopping-bag" size={18} />

                    {cartCount > 0 && (
                        <View className="absolute -top-1 -right-1 w-5 h-5 bg-primary rounded-full items-center justify-center">
                            <Text className="text-xs text-primary-foreground">
                                {cartCount}
                            </Text>
                        </View>
                    )}
                </Card>
            </Pressable>
          )}
        </View>
    </View>
  );
}
