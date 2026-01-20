import { View } from "@/components/Themed";
import Feather from "@expo/vector-icons/Feather";
import IconButton from "@/components/IconButton";

export default function SpaceHeaderActions({
  onBack,
}: {
  onBack: () => void;
}) {
  return (
    <View className="absolute top-0 left-0 right-0 p-4 flex-row justify-between">
      <IconButton onPress={onBack}>
        <Feather name="arrow-left" size={20} />
      </IconButton>

      <View className="flex-row gap-2">
        <IconButton>
          <Feather name="share-2" size={18} />
        </IconButton>
        <IconButton>
          <Feather name="heart" size={18} />
        </IconButton>
      </View>
    </View>
  );
}
