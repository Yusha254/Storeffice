import { FilterPill } from "@/components/FilterPill";
import { ScrollView, Container } from "@/components/Themed";
import Header from "@/components/Header";
import SpaceCard from "@/components/SpaceCard";
import { featuredSpaces } from "@/data/sampleData";
import React, { useState } from "react";

export default function SpacesScreen() {
  return (
    <Container>
        <Header
            title="Marketplace"
            subtitle="Browse available spaces"
            showNotifications={false}
            showRoleSwitch={false}
            showCart={false}
        />
        <ScrollView className="p-4">


        </ScrollView>
    </Container>
  );
}