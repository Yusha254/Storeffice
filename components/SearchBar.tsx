// components/SearchBar.tsx
import { View, TextInput } from "@/components/Themed";
import Feather from "@expo/vector-icons/Feather";
import { Pressable } from "react-native";
import { SearchBarProps } from "@/interface";


export default function SearchBar({ value, onChange, onFilterPress }: SearchBarProps) {
  return (
    <View className="flex-row gap-2">
      <View className="flex-1 relative">
        <View className="absolute left-3 top-1/2 -translate-y-1/2 z-10">
          <Feather name="search" size={18} />
        </View>

        <TextInput
          placeholder="Search locations, space types..."
          value={value}
          onChangeText={onChange}
          className="pl-10"
        />
      </View>

      <Pressable
        onPress={onFilterPress}
        className="w-12 h-12 bg-card rounded-2xl items-center justify-center border bo"
      >
        <Feather name="sliders" size={18} />
      </Pressable>
    </View>
  );
}
