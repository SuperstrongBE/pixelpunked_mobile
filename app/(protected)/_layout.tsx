import {useXPRAuth} from "@/components/providers/XPRProvider";
import {useAccount} from "@/hooks/api/useAccount";
import {useAuthor} from "@/hooks/api/useAuthor";
import {router, Stack} from "expo-router";
import "react-native-reanimated";
import {useSafeAreaInsets} from "react-native-safe-area-context";

export default function RootLayout() {
  const {session, login} = useXPRAuth();
  const {data: account} = useAccount(session?.auth?.actor.toString());
  const {data: profile} = useAuthor(session?.auth?.actor.toString());
  const insets = useSafeAreaInsets();
  if (!session) {
    login(true)
      .then(({session}) => {
        if (session) router.push("/(protected)/(tabs)");
        else router.push("/(login)");
      })
      .catch(error => {
        console.error(error);
      });
  }
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{headerShown: false}} />
      <Stack.Screen
        name="add-post"
        options={{headerShown: false, presentation: "modal"}}
      />
      <Stack.Screen name="+not-found" />
    </Stack>
  );
}
