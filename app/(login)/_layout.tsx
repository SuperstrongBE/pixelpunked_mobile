import {useXPRAuth} from "@/components/providers/XPRProvider";
import {fetchAccount} from "@/services/rpc/fetchAccount";
import {router, Stack} from "expo-router";
import {View} from "react-native";
import {useSafeAreaInsets} from "react-native-safe-area-context";

export default function LoginLayout() {
  const {session, login} = useXPRAuth();
  const insets = useSafeAreaInsets();
  if (!session) {
    login(true)
      .then(async ({session}) => {
        if (!session) return;
        const account = await fetchAccount(session?.auth?.actor?.toString());
        if (account) {
          console.log("redirecting to protected", account);
          router.push("/(protected)/(tabs)");
        } else {
          router.push("/(login)/register");
        }
      })
      .catch(error => {
        console.error(error);
      });
  }
  return (
    <View
      style={{
        flex: 1,

        marginBottom: insets.bottom,
      }}
    >
      <Stack>
        <Stack.Screen name="index" options={{headerShown: false}} />
      </Stack>
    </View>
  );
}
