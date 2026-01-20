import { ScrollView, View, Container } from "@/components/Themed";
import { useState } from "react";
import Header from "@/components/Header";
import { FilterPill } from "@/components/FilterPill";
import SpaceCard from "@/components/SpaceCard";

import { featuredSpaces } from "@/data/sampleData";

export default function ShopScreen() {
  const [activeFilter, setActiveFilter] =
    useState<"all" | "retail" | "office">("all");

  const [cart, setCart] = useState<number[]>([]);

  const filtered =
    activeFilter === "all"
      ? featuredSpaces
      : featuredSpaces.filter(s => s.type === activeFilter);

  const toggleCart = (id: number) => {
    setCart(prev =>
      prev.includes(id)
        ? prev.filter(i => i !== id)
        : [...prev, id]
    );
  };

  return (
    <Container className="flex-1">
        <ScrollView className="p-4">
            <Header
                title="Marketplace"
                subtitle="Browse available spaces"
                showCart
                cartCount={cart.length}
            />

            {/* FILTERS */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View className="flex-row gap-2 my-4">
                    <FilterPill
                        label="All"
                        active={activeFilter === "all"}
                        onPress={() => setActiveFilter("all")}
                    />

                    <FilterPill
                        label="Retail"
                        active={activeFilter === "retail"}
                        onPress={() => setActiveFilter("retail")}
                    />

                    <FilterPill
                        label="Office"
                        active={activeFilter === "office"}
                        onPress={() => setActiveFilter("office")}
                    />
                </View>
            </ScrollView>

            {/* GRID */}
            <View className="flex-row flex-wrap justify-between">
                {filtered.map(space => (
                    <View key={space.id} className="w-[48%] mb-3">
                        <SpaceCard
                            space={space}
                            showAction
                            actionActive={cart.includes(space.id)}
                            onActionPress={() => toggleCart(space.id)}
                        />
                    </View>
                ))}
            </View>
        </ScrollView>
    </Container>
  );
}
