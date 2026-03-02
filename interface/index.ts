import FontAwesome from '@expo/vector-icons/FontAwesome';

/*-----------------Theme Props-----------------*/

export type ThemeProps = {
  lightColor?: string;
  darkColor?: string;
  className?: string;
  lightBorderColor?: string;
  darkBorderColor?: string;
};

/*-----------------COMPONENT TYPES-----------------*/
export type HeaderProps = {
  title: string;
  subtitle?: string;

  showRoleSwitch?: boolean;
  showNotifications?: boolean;

  showCart?: boolean;
  cartCount?: number;
  onCartPress?: () => void;
};

export type SearchBarProps = {
  value: string;
  onChange: (text: string) => void;
  onFilterPress?: () => void;
};

export type SpaceCardProps = {
  space: SpaceItem;
  compact?: boolean;

  showAction?: boolean;
  actionActive?: boolean;
  onActionPress?: () => void;
};

export type ProfileActionRowProps = {
  label: string;
  icon: React.ReactNode;
  badge?: string;
  showToggle?: boolean;
  toggleValue?: boolean;
  onToggle?: (v: boolean) => void;
  onPress?: () => void;
};

export type FilterPillProps = {
  active: boolean;
  label: string;
  icon?: React.ReactNode;
  onPress: () => void;
};

export interface IconButtonProps {
  onPress?: () => void;
  children: React.ReactNode;
}

export interface PrimaryButtonProps {
  title: string;
  onPress?: () => void;
}

export interface SpaceQuickInfoProps {
  space: SpaceItem;
}

export interface SpaceDescriptionProps {
  space: SpaceItem;
}

export interface StatsGridProps {
  data: StatItem[];
  showIcons?: boolean;
}

/*-----------------DATA TYPES-----------------*/

export interface StatItem {
  label: string;
  value?: string;
  icon?: keyof typeof FontAwesome.glyphMap; 
}
export type SpaceType = "retail" | "office";

export interface SpaceItem {
  id: number;
  name: string;
  type: SpaceType;
  location: string;
  price: string;
  rating?: number;
  traffic?: string;
  size?: string;
  image: string;
  badge?: string | null;
  description: string;
}
