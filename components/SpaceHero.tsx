import { View } from "@/components/Themed";
import { Image } from "react-native";

export default function SpaceHero({ image }: { image: string }) {
  return (
    <View className="h-72">
      <Image
        source={{ uri: image }}
        className="w-full h-full"
        resizeMode="cover"
      />
    </View>
  );
}
