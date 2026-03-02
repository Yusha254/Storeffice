// components/SearchBar.tsx
import { View, TextInput } from "@/components/Themed";
import Feather from "@expo/vector-icons/Feather";
import { Pressable, useColorScheme } from "react-native";
import { SearchBarProps } from "@/interface";


export default function SearchBar({ value, onChange, onFilterPress }: SearchBarProps) {
  const colorScheme = useColorScheme();
  const iconColor = colorScheme === "dark" ? "#ffffff" : "#000000";
  const placeholderColor = colorScheme === "dark" ? "#9ca3af" : "#6b7280"; // gray-400 / gray-500

  return (
    <View className="flex-row gap-2">
      <View className="flex-1 relative justify-center">
        <View className="absolute left-3 z-10">
          <Feather name="search" size={18} color={iconColor} />
        </View>

        <TextInput
          placeholder="Search locations, space types..."
          placeholderTextColor={placeholderColor}
          value={value}
          onChangeText={onChange}
          className="pl-10 py-3 rounded-xl bg-card border border-border"
          style={{
            color: iconColor // Ensure text is visible
          }}
          lightColor="#000000"
          darkColor="#ffffff"
        />
      </View>

      <Pressable
        onPress={onFilterPress}
        className="w-12 aspect-square bg-card rounded-xl items-center justify-center border border-border"
      >
        <Feather name="sliders" size={18} color={iconColor} />
      </Pressable>
    </View>
  );
}
