import {useXPRAuth} from "@/components/providers/XPRProvider";
import {ThemedText} from "@/components/ThemedText";
import {useAccount} from "@/hooks/api/useAccount";
import {Redirect} from "expo-router";
import {View} from "react-native";

export default function Verify() {
  const {session} = useXPRAuth();
  const {
    data: account,
    isLoading,
    isFetched,
  } = useAccount(session?.auth.actor.toString());
  if (!isLoading && isFetched) {
    if (!account) return <Redirect href={"/(login)/register"} />;
    console.log(account, "should be redirecting");
    if (account.collection) return <Redirect href={"/(protected)/(tabs)"} />;
  }

  return (
    <View>
      <ThemedText>Verify{JSON.stringify(account)}</ThemedText>
    </View>
  );
}
