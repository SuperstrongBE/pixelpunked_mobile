/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

const tintColorLight = "#0a7ea4";
const tintColorDark = "#0a7ea4";
const disabledTintColorLight = "#0a7ea4";
const disabledTintColorDark = "#0a7ea4";

export const Colors = {
  light: {
    text: "#11181C",
    header: "#ECEDEE",
    separator: "#ECEDEE",
    lowContrast: "#ECEDEE",
    background: "#fff",
    tint: tintColorLight,
    disabledTint: disabledTintColorLight,
    icon: "#687076",
    tabIconDefault: "#687076",
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: "#ECEDEE",
    header: "#232323",
    separator: "#232323",
    lowContrast: "#232323",
    background: "#151718",
    tint: tintColorDark,
    disabledTint: disabledTintColorDark,
    icon: "#9BA1A6",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: tintColorDark,
  },
};
