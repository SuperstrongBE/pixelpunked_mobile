import {useXPRAuth} from "@/components/providers/XPRProvider";
import {ThemedText} from "@/components/ThemedText";
import {useAccount} from "@/hooks/api/useAccount";
import {useAuthor} from "@/hooks/api/useAuthor";
import {Image} from "expo-image";
import {View} from "react-native";
import {useSafeAreaInsets} from "react-native-safe-area-context";

export default function AppHeader() {
  const insets = useSafeAreaInsets();
  const {session} = useXPRAuth();
  const {data: account} = useAccount(session?.auth?.actor.toString());
  const {data: profile} = useAuthor(session?.auth?.actor.toString());

  return (
    <View
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
      }}
    >
      <View
        style={{
          paddingHorizontal: 10,
          paddingBottom: 10,
          height: 50 + insets.top,
          width: "100%",
          flexDirection: "row",
          alignItems: "flex-end",
          justifyContent: "space-between",
        }}
      >
        <ThemedText type="subtitle">PixelPunked</ThemedText>
        <View style={{flexDirection: "row", alignItems: "center", gap: 5}}>
          {account && (
            <ThemedText
              type="default"
              style={{fontSize: 13, fontWeight: "bold"}}
            >
              {account?.escrowed.toString() ?? "0.0000 XPR"}
            </ThemedText>
          )}
          <View
            style={{
              width: 30,
              height: 30,
              backgroundColor: "white",
              borderRadius: 15,
              overflow: "hidden",
            }}
          >
            {profile?.avatar && (
              <Image
                source={{uri: `data:image/png;base64,${profile?.avatar}`}}
                style={{
                  width: 30,
                  height: 30,
                }}
              />
            )}
          </View>
        </View>
      </View>
    </View>
  );
}
