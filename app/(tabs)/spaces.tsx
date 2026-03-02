import { useState } from "react";
import { ScrollView, Container, View } from "@/components/Themed";
import Header from "@/components/Header";
import { FilterPill } from "@/components/FilterPill";
import SpaceCard from "@/components/SpaceCard";
import { featuredSpaces } from "@/data/sampleData";
import Feather from "@expo/vector-icons/Feather";

export default function SpacesScreen() {
  const [activeCategory, setActiveCategory] = useState<"all" | "retail" | "office">("all");

  const filteredSpaces = activeCategory === "all"
    ? featuredSpaces
    : featuredSpaces.filter(s => s.type === activeCategory);

  return (
    <Container className="flex-1">
      <Header title="Spaces" subtitle="Find your space" showNotifications />

      <View className="px-4 pb-2">
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="grow-0">
          <View className="flex-row gap-2 mb-4">
            <FilterPill
              label="All Spaces"
              active={activeCategory === "all"}
              onPress={() => setActiveCategory("all")}
              icon={<Feather name="grid" size={14} color={activeCategory === "all" ? "white" : "gray"} />}
            />
            <FilterPill
              label="Rental Space"
              active={activeCategory === "retail"}
              onPress={() => setActiveCategory("retail")}
              icon={<Feather name="shopping-bag" size={14} color={activeCategory === "retail" ? "white" : "gray"} />}
            />
            <FilterPill
              label="Office & Storage"
              active={activeCategory === "office"}
              onPress={() => setActiveCategory("office")}
              icon={<Feather name="briefcase" size={14} color={activeCategory === "office" ? "white" : "gray"} />}
            />
          </View>
        </ScrollView>
      </View>

      <ScrollView className="px-4">
        <View className="gap-4 pb-4">
          {filteredSpaces.map(space => (
            <SpaceCard key={space.id} space={space} />
          ))}
        </View>
      </ScrollView>
    </Container>
  );
}