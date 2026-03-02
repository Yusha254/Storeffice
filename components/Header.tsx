import FontAwesome from '@expo/vector-icons/FontAwesome';
import Feather from '@expo/vector-icons/Feather';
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
    <View className="flex-row items-center justify-between mb-6 z-50">
      <View>
        <Text className="text-2xl font-bold">{title}</Text>
        <Text className="text-sm opacity-70">
          {subtitle}
        </Text>
      </View>

      <View className="flex-row gap-3 z-50">
        {showRoleSwitch && (
          <View className="relative z-50">
            <Pressable onPress={() => { }}>
              <Card className="flex-row items-center gap-2 p-2 px-3 rounded-full border border-border">
                <Feather name="user" size={16} color="black" />
                <Text className="font-medium text-sm">Customer</Text>
                <Feather name="chevron-down" size={14} color="gray" />
              </Card>
            </Pressable>

            {/* Dropdown Menu - Hidden for now as requested "just the dropdown" visually, 
                    but if I need to show it open I would use state. 
                    The user said "The header should have a role drop-down... For now I just want the drop down."
                    I will add the visual indicator of a dropdown trigger above. 
                    If the user wants the ACTUAL list to open, I need state. 
                    "role drop-down which enables a user to change their role... For now the drop-down should just exist"
                    I'll implement a simple state to toggle it so they can see it works.
                */}
          </View>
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
