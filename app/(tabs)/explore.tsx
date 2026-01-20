import React, { useState } from 'react';
import { View, ScrollView, Container, Text } from '@/components/Themed';
import Header from '@/components/Header';
import { FilterPill } from '@/components/FilterPill';
import SpaceCard from '@/components/SpaceCard';
import SearchBar from '@/components/SearchBar';
import { featuredSpaces } from '@/data/sampleData';

export default function ExploreScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] =
    useState<"all" | "retail" | "office">("all");

  const filteredSpaces =
    activeCategory === "all"
      ? featuredSpaces
      : featuredSpaces.filter(
          s => s.type === activeCategory
        );

  return (
    <Container>
        <ScrollView className="p-4">
            <Header
                title="Explore Spaces"
                subtitle="Discover spaces for your business"
                showNotifications={false}
                showRoleSwitch={false}
            />

            <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
            />

            {/* Filters */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View className="flex-row gap-2 my-4">
                    <FilterPill
                        label="All"
                        active={activeCategory === "all"}
                        onPress={() => setActiveCategory("all")}
                    />

                    <FilterPill
                        label="Retail"
                        active={activeCategory === "retail"}
                        onPress={() => setActiveCategory("retail")}
                    />

                    <FilterPill
                        label="Office"
                        active={activeCategory === "office"}
                        onPress={() => setActiveCategory("office")}
                    />
                </View>
            </ScrollView>   
            {/* Trending */}
            <View className="mb-4">
                <View className="flex-row flex-wrap justify-between">
                    {filteredSpaces.slice(0, 4).map(space => (
                        <View key={space.id} className="w-[48%] mb-3">
                            <SpaceCard space={space} />
                        </View>
                    ))}
                </View>
            </View>
            {/* All Spaces */}
            <View className="gap-3">
                <Text className="font-bold">All Spaces</Text>
                {filteredSpaces.map(space => (
                    <SpaceCard
                        key={space.id}
                        space={space}
                        compact
                    />
                ))}
            </View>
        </ScrollView>
    </Container>
  );
}