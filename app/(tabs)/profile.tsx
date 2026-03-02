import { useState } from "react";
import Header from "@/components/Header";
import { Container, View, ScrollView } from "@/components/Themed";
import ProfileInfoCard from "@/components/ProfileInfoCard";
import StatsGrid from "@/components/StatsGrid";
import ProfileActionRow from "@/components/ProfileActionRow";
import LogoutButton from "@/components/LogoutButton";
import { useRouter } from "expo-router";
import { customerAnalytics } from "@/data/sampleData";
import Feather from "@expo/vector-icons/Feather";
import FontAwesome from "@expo/vector-icons/FontAwesome";

export default function ProfileScreen() {
  const [darkMode, setDarkMode] = useState(true);
  const router = useRouter();

  const profileActions = [
    /*{
     label: "Dark Mode",
     icon: <FontAwesome name="moon-o" size={18} color="#22c55e" />,
     showToggle: true,
     toggleValue: darkMode,
     onToggle: setDarkMode,
   },*/
    {
      label: "My Bookings",
      badge: "3",
      icon: <Feather name="calendar" size={18} color="#22c55e" />,
      onPress: () => router.push("/bookings"),
    },
    {
      label: "My Orders",
      icon: <Feather name="shopping-bag" size={18} color="#22c55e" />,
      onPress: () => router.push("/orders"),
    },
    {
      label: "Payment Methods",
      icon: <Feather name="credit-card" size={18} color="#22c55e" />,
      onPress: () => router.push("/payment-methods"),
    },
    {
      label: "Notifications",
      icon: <Feather name="bell" size={18} color="#22c55e" />,
      onPress: () => router.push("/notifications"),
    },/*
  {
    label: "Settings",
    icon: <Feather name="settings" size={18} color="#22c55e" />,
    onPress: () => router.push("/settings"),
  },*/
  ];


  return (
    <Container className="flex-1">
      <Header
        title="Profile"
        subtitle="Manage your account"
      />
      <ScrollView className="p-4">
        <ProfileInfoCard />
        <StatsGrid data={customerAnalytics} showIcons={false} />
        {profileActions.map((item, index) => (
          <ProfileActionRow
            key={index}
            label={item.label}
            icon={item.icon}
            badge={item.badge}
            onPress={item.onPress}
          /*showToggle={item.showToggle}
          toggleValue={item.toggleValue}
          onToggle={item.onToggle}
          */
          />
        ))}

        <LogoutButton />
      </ScrollView>
    </Container>
  );
}