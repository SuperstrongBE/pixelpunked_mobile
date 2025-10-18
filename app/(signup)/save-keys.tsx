import {ThemedText} from "@/components/ThemedText";
import {IconSymbol} from "@/components/ui/IconSymbol";
import {ThemedButton} from "@/components/ui/ThemedButton";
import {useMnemonicReminder} from "@/hooks/pdf/useMnemonicReminder";

import {router, useLocalSearchParams} from "expo-router";
import {useState} from "react";
import {KeyboardAvoidingView, View} from "react-native";

export default function Succeed() {
  const {mnemonic} = useLocalSearchParams();
  const {actorName} = useLocalSearchParams();
  const {generateReminder} = useMnemonicReminder();
  const [saved, setSaved] = useState(false);

  const saveMnemonic = async () => {
    await generateReminder(actorName as string, mnemonic as string);
    console.log("reminderURI saved !");
    setSaved(true);
  };

  return (
    <KeyboardAvoidingView
      style={{
        flex: 1,
        flexGrow: 1,
        height: "100%",
        justifyContent: "center",
        alignItems: "center",
        gap: 10,
      }}
    >
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          width: "100%",
          padding: 10,
        }}
      >
        <View style={{gap: 10, alignItems: "center"}}>
          <IconSymbol
            name="exclamationmark.triangle"
            color="orange"
            size={100}
          />
          <ThemedText type="subtitle">Warning !</ThemedText>
          <ThemedText>
            Before finishing, we strongly recommend you to save your mnemonic
            keys in a secure place, as they are the only way to access your
            account.
          </ThemedText>
          <ThemedButton
            title="Save mnemonic"
            onPress={() => {
              saveMnemonic();
            }}
          ></ThemedButton>
        </View>
      </View>
      <View
        style={{
          gap: 10,

          width: "100%",
          paddingHorizontal: 10,
        }}
      >
        <ThemedButton
          title="Login"
          onPress={() => {
            router.push({pathname: "/(login)"});
          }}
          disabled={!saved}
        ></ThemedButton>
      </View>
    </KeyboardAvoidingView>
  );
}
