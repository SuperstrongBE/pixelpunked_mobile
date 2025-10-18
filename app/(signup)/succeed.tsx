import {ThemedText} from "@/components/ThemedText";
import {IconSymbol} from "@/components/ui/IconSymbol";
import {ThemedButton} from "@/components/ui/ThemedButton";
import * as Clipboard from "expo-clipboard";
import {router, useLocalSearchParams} from "expo-router";
import {useState} from "react";
import {KeyboardAvoidingView, Linking, View} from "react-native";
import Toast from "react-native-toast-message";

export default function Succeed() {
  const {mnemonic} = useLocalSearchParams();
  const {actorName} = useLocalSearchParams();
  const [copied, setCopied] = useState(false);

  const copyMnemonic = async () => {
    console.log(mnemonic);
    await Clipboard.setStringAsync(mnemonic as string);
    setCopied(true);
    Toast.show({
      type: "success",
      text1: "Mnemonic copied to clipboard",
    });
    Linking.openURL("proton://import");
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
          <IconSymbol name="checkmark.circle" color="green" size={100} />
          <ThemedText type="subtitle">
            Account created successfully !
          </ThemedText>
          <ThemedText>
            You can now copy your mnemonic key and past it in Webauth to import
            your new account, once it&apos;s done you will be able to use your
            account in the app.
          </ThemedText>
          <ThemedButton
            title="Copy mnemonic"
            onPress={() => {
              copyMnemonic();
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
          disabled={!copied}
          title="Next"
          onPress={() => {
            router.push({
              pathname: "/(signup)/save-keys",
              params: {mnemonic: mnemonic, actorName: actorName},
            });
          }}
        ></ThemedButton>
      </View>
    </KeyboardAvoidingView>
  );
}
