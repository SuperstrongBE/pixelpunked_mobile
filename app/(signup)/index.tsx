import {useXPRAuth} from "@/components/providers/XPRProvider";
import {ThemedText} from "@/components/ThemedText";
import {Input} from "@/components/ui/forms/TextInput";
import {IconSymbol} from "@/components/ui/IconSymbol";
import {ThemedButton} from "@/components/ui/ThemedButton";
import {useMnemonicReminder} from "@/hooks/pdf/useMnemonicReminder";
import {createAccount} from "@/services/api/account/createAccount";
import {generateKeys} from "@/utils/key";
import {NameSchema} from "@/utils/name";
import {router} from "expo-router";
import {useCallback, useEffect, useState} from "react";
import {Dimensions, KeyboardAvoidingView, View} from "react-native";
import {z} from "zod";

const WIDTH = Dimensions.get("window").width;

export default function Signup() {
  const {hasWebauth} = useXPRAuth();
  const [actorName, setActorName] = useState("");
  const [exportedReminderURI, setExportedReminderURI] = useState("");
  const [formErrors, setFormErrors] = useState<string[]>();
  const {generateReminder} = useMnemonicReminder();
  useEffect(() => {
    if (!hasWebauth) {
      console.log("no webauth");
      //router.replace("/install-webauth");
    }
  }, [hasWebauth]);

  const onCreateAccount = async () => {
    const keys = generateKeys();

    const accountTx = await createAccount({
      actorName,
      publicKey: keys.publicKey,
    });
    if (accountTx) {
      router.push({
        pathname: "/(signup)/succeed",
        params: {
          mnemonic: keys.mnemonic,
          actorName,
        },
      });
    }
  };

  const validateName = useCallback((name: string) => {
    NameSchema.safeParseAsync(name).then(result => {
      if (!result.success && result.error) {
        const errorTree = z.treeifyError(result.error);
        setFormErrors(errorTree.errors as []);
      } else {
        setFormErrors([]);
      }
    });
  }, []);

  const validationColor = useCallback(
    (errorRef: string) => {
      if (!formErrors) return "#ffffff";
      return formErrors.includes(errorRef) ? "red" : "green";
    },
    [formErrors]
  );

  const validationIcon = useCallback(
    (errorRef: string) => {
      if (!formErrors) return "circle";
      return formErrors.includes(errorRef)
        ? "exclamationmark.triangle"
        : "checkmark.circle";
    },
    [formErrors]
  );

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
          width: "100%",
          padding: 10,
        }}
      >
        <View style={{gap: 10}}>
          <Input
            placeholder="Actor name"
            value={actorName}
            autoCapitalize="none"
            autoCorrect={false}
            onChangeText={setActorName}
            onFocus={() => {
              console.log("focus");
            }}
            onBlur={() => {
              validateName(actorName);
            }}
          />
          <View style={{gap: 5}}>
            <View style={{flexDirection: "row", gap: 5, alignItems: "center"}}>
              <IconSymbol
                name={validationIcon("length")}
                size={18}
                color={validationColor("length")}
              />
              <ThemedText style={{color: validationColor("length")}}>
                Between 4 and 12 characters
              </ThemedText>
            </View>

            <View style={{flexDirection: "row", gap: 5, alignItems: "center"}}>
              <IconSymbol
                name={validationIcon("start")}
                size={18}
                color={validationColor("start")}
              />
              <ThemedText style={{color: validationColor("start")}}>
                Start with a letter
              </ThemedText>
            </View>
            <View style={{flexDirection: "row", gap: 5, alignItems: "center"}}>
              <IconSymbol
                name={validationIcon("contains")}
                size={18}
                color={validationColor("contains")}
              />
              <ThemedText style={{color: validationColor("contains")}}>
                Only contain lowercase and digits 1–5
              </ThemedText>
            </View>
            <View style={{flexDirection: "row", gap: 5, alignItems: "center"}}>
              <IconSymbol
                name={validationIcon("exists")}
                size={18}
                color={validationColor("exists")}
              />

              <ThemedText style={{color: validationColor("exists")}}>
                Name is free to use
              </ThemedText>
            </View>
          </View>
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
          title="Create the account"
          onPress={() => onCreateAccount()}
        ></ThemedButton>
      </View>
    </KeyboardAvoidingView>
  );
}
