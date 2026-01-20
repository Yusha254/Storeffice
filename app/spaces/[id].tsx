import { View, ScrollView, Container } from "@/components/Themed";
import { useLocalSearchParams, useRouter } from "expo-router";
import { featuredSpaces } from "@/data/sampleData";
import SpaceHero from "@/components/SpaceHero";
import SpaceHeaderActions from "@/components/SpaceHeaderActions";
import SpaceQuickInfo from "@/components/SpaceQuickInfo";
import SpaceAmenities from "@/components/SpaceAmenities";
import SpaceBottomCTA from "@/components/SpaceBottomCTA";
import SpaceDescription from "@/components/SpaceDescription";

export default function SpaceDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const space = featuredSpaces.find(
    s => s.id.toString() === id
  );

  if (!space) return null;

  return (
    <Container className="flex-1">

      <SpaceHero image={space.image} />
      <SpaceHeaderActions onBack={router.back} />

      <ScrollView className="p-4 pb-32">
        <SpaceQuickInfo space={space} />
        <SpaceDescription space={space} />
        <SpaceAmenities list={["WiFi","Parking","High Traffic Area","Security System"]} />
        <SpaceBottomCTA price={space.price} />
      </ScrollView>

      

    </Container>
  );
}

