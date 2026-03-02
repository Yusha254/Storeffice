import { Text } from "@/components/Themed";
import { Pressable } from "react-native";
import { FilterPillProps } from "@/interface";


export function FilterPill({ active, label, icon, onPress }: FilterPillProps) {
  return (
    <Pressable
      onPress={onPress}
      className={`
        px-4 py-2 rounded-xl flex-row items-center gap-2 border
        ${active
          ? "bg-primary border-primary"
          : "bg-card border-border"
        }
      `}
    >
      {icon}
      <Text
        className={`
          font-medium
          ${active
            ? "text-primary-foreground"
            : "text-foreground"
          }
        `}
      >
        {label}
      </Text>
    </Pressable>
  );
}
