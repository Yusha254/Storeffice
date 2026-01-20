import { useState } from "react";
import Header from "@/components/Header";
import { Container, View, ScrollView } from "@/components/Themed";
import ProfileInfoCard from "@/components/ProfileInfoCard";
import StatsGrid from "@/components/StatsGrid";
import ProfileActionRow from "@/components/ProfileActionRow";
import LogoutButton from "@/components/LogoutButton";

import Feather from "@expo/vector-icons/Feather";
import FontAwesome from "@expo/vector-icons/FontAwesome";


export default function ProfileScreen() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <Container className="flex-1">
        <Header 
            title="Profile" 
            subtitle="Manage your account" 
        />
        <ScrollView className="p-4 pb-10">
            <ProfileInfoCard/>
            <ProfileActionRow
                label="Dark Mode"
                icon={<FontAwesome name="moon-o" size={18} color={'#22c55e'}/>}
                showToggle
                toggleValue={darkMode}
                onToggle={setDarkMode}
            />

            <ProfileActionRow
                label="My Bookings"
                badge="3"
                icon={<Feather name="calendar" size={18} color={'#22c55e'}/>}
            />

            <ProfileActionRow
                label="My Orders"
                icon={<Feather name="shopping-bag" size={18} color={'#22c55e'}/>}
            />

            <ProfileActionRow
                label="Payment Methods"
                icon={<Feather name="credit-card" size={18} color={'#22c55e'}/>}
            />

            <ProfileActionRow
                label="Notifications"
                icon={<Feather name="bell" size={18} color={'#22c55e'}/>}
            />

            <ProfileActionRow
                label="Settings"
                icon={<Feather name="settings" size={18} color={'#22c55e'}/>}
            />
            <LogoutButton/>


          </ScrollView>
        </Container>
  );
}