import { ScrollView, Container } from "@/components/Themed";
import Header from "@/components/Header";
import StatsGrid from "@/components/StatsGrid";
import FeaturedSpaces from "@/components/FeaturedSpaces";
import QuickActions from "@/components/QuickActions";

export default function HomeScreen() {
  const userRole = "customer"; // simplified

  return (
    <Container className="flex-1">
      <ScrollView className="p-4">
        <Header 
            title="Storeffice" 
            subtitle="Find your perfect space" 
            showRoleSwitch={true} 
            showNotifications={true} 
            showCart={false}
        />
        <StatsGrid />
        <FeaturedSpaces />
        <QuickActions />
      </ScrollView>
    </Container>
  );
}
