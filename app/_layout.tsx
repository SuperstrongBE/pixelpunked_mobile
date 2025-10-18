import {InvalidationProvider} from "@/components/providers/InvalidationProvider";
import {XPRProvider} from "@/components/providers/XPRProvider";
import AppHeader from "@/components/ui/Header/AppHeader";
import {useColorScheme} from "@/hooks/useColorScheme";
import {ActionSheetProvider} from "@expo/react-native-action-sheet";
import {DarkTheme, DefaultTheme, ThemeProvider} from "@react-navigation/native";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {useFonts} from "expo-font";
import {Stack} from "expo-router";
import {StatusBar} from "expo-status-bar";
import {GestureHandlerRootView} from "react-native-gesture-handler";
import {KeyboardProvider} from "react-native-keyboard-controller";
import "react-native-reanimated";
import Toast from "react-native-toast-message";

const queryClient = new QueryClient();

console.log(process.env);

export const unstable_settings = {
  // Ensure any route can link back to `/`
  initialRouteName: "index",
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    <>
      <XPRProvider
        config={{
          chainId:
            "71ee83bcf52142d61019d95f9cc5427ba6a0d7ff8accd9e2088ae2abeaf3d3dd",
          endpoints: ["https://tn1.protonnz.com"],
          requestAccount: "futureshit",
          getReturnUrl: () => "futureshitmobile://",
          scheme: "proton-test",
        }}
      >
        <GestureHandlerRootView style={{flex: 1}}>
          <KeyboardProvider>
            <QueryClientProvider client={queryClient}>
              <InvalidationProvider>
                <ActionSheetProvider>
                  <ThemeProvider
                    value={colorScheme === "dark" ? DarkTheme : DefaultTheme}
                  >
                    <AppHeader />
                    <Stack screenOptions={{headerShown: false}}>
                      <Stack.Screen name="+not-found" />
                    </Stack>
                    <StatusBar style="auto" />
                  </ThemeProvider>
                </ActionSheetProvider>
              </InvalidationProvider>
            </QueryClientProvider>
          </KeyboardProvider>
        </GestureHandlerRootView>
      </XPRProvider>
      <Toast />
    </>
  );
}
