/**
 * Learn more about Light and Dark modes:
 * https://docs.expo.io/guides/color-schemes/
 */

import { useColorScheme } from 'react-native';
import {
  Text as RNText,
  View as RNView,
  TextInput as RNTextInput,
  ScrollView as RNScrollView,
  ScrollViewProps,
} from "react-native";
import { ThemeProps } from '@/interface';
import { SafeAreaView } from 'react-native-safe-area-context';

export type TextProps = ThemeProps & RNText["props"];
export type ViewProps = ThemeProps & RNView["props"];
export type TextInputProps = ThemeProps & RNTextInput["props"];

function resolveColor(
  theme: "light" | "dark",
  lightColor?: string,
  darkColor?: string
) {
  return theme === "dark" ? darkColor : lightColor;
}

const colorScheme = useColorScheme();
const theme = colorScheme === "dark" ? "dark" : "light";

export function Text({
  lightColor,
  darkColor,
  className,
  style,
  ...props
}: TextProps) {
  const color =
    resolveColor(theme, lightColor, darkColor) ??
    (theme === "dark" ? "#ffffff" : "#000000");

  return (
    <RNText
      className={className}
      style={[{ color }, style]}
      {...props}
    />
  );
}

export function Card({
  lightColor,
  darkColor,
  lightBorderColor,
  darkBorderColor,
  className,
  style,
  ...props
}: ViewProps) {
  const backgroundColor =
    resolveColor(theme, lightColor, darkColor) ??
    (theme === "dark" ? "#064e3b" : "#ffffff");

  const borderColor =
    resolveColor(theme, lightColor, darkColor) ??
    (theme === "dark" ? "#05451c" : "#bff2d2");

  return (
    <RNView
      className={`rounded-2xl p-4 ${className ?? ""}`}
      style={[
        {
          backgroundColor,
          borderWidth: 1,
          borderColor,
        },
        style,
      ]}
      {...props}
    />
  );
}

export function TextInput({
  lightColor,
  darkColor,
  className,
  style,
  ...props
}: TextInputProps) {
  const color =
    resolveColor(theme, lightColor, darkColor) ??
    (theme === "dark" ? "#052E16" : "#ffffff");

  return (
    <RNTextInput
      className={className}
      style={[{ color }, style]}
      {...props}
    />
  );
}

export function View({
  lightColor,
  darkColor,
  className,
  style,
  ...props
}: ViewProps) {
  const bg =
    resolveColor(theme, lightColor, darkColor) ?? "transparent";

  return (
    <RNView
      className={className}
      style={[{ backgroundColor: bg }, style]}
      {...props}
    />
  );
}

export function Container({
  lightColor,
  darkColor,
  className,
  style,
  ...props
}: ViewProps) {
  const backgroundColor =
    resolveColor(theme, lightColor, darkColor) ??
    (theme === "dark" ? "#052E16" : "#F0FDF4");

  return (
    <SafeAreaView
      className={`flex-1 ${className ?? ""}`}
      edges={["top"]}
    >
      <RNView
        className={className}
        style={[{ backgroundColor }, style]}
        {...props}
      />
    </SafeAreaView>
  );
}

export function ScrollView({
  lightColor,
  darkColor,
  className,
  style,
  ...props
}: ScrollViewProps & ThemeProps) {
  const bg = "transparent";

  return (
    <RNScrollView
      className={className}
      style={[{ backgroundColor: bg }, style]}
      showsVerticalScrollIndicator={false}
      {...props}
    />
  );
}