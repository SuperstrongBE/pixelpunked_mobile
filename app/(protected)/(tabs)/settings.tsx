import {useXPRAuth} from "@/components/providers/XPRProvider";
import {ThemedText} from "@/components/ThemedText";
import {IconSymbol} from "@/components/ui/IconSymbol";
import {ThemedButton} from "@/components/ui/ThemedButton";
import {refreshIdentityProof} from "@/services/api/auth/refresh-identity-proof";
import {generateAuth} from "@/services/contracts/generateAuth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {Image} from "expo-image";
import {useEffect, useRef, useState} from "react";
import {Dimensions, View} from "react-native";

const WIDTH = Dimensions.get("window").width;

export default function Settings() {
  const {session, setReturnUrl} = useXPRAuth();
  const [proofToken, setProofToken] = useState<string | null>(null);
  const [catPict, setCatPict] = useState<string | null>(null);
  const imageRef = useRef<Image | null>(null);
  const handleGenerateAuth = async () => {
    if (!session) return;
    setReturnUrl("futureshitmobile:///(protected)/(tabs)/settings");
    const generateAuthTX = await generateAuth(session);
    if (!generateAuthTX) return;
    const identityProof = await refreshIdentityProof({
      signer: {
        actor: session?.auth.actor.toString()!,
        permission: session?.auth.permission.toString()!,
        public_key: session?.publicKey.toString()!,
      },
      transaction: generateAuthTX.resolvedTransaction,
      signatures: generateAuthTX.signatures.map(signature =>
        signature.toString()
      ),
    });
    const identityProofJson = await identityProof.json();
    await AsyncStorage.setItem("proof_token", identityProofJson.jwt);
    AsyncStorage.setItem("proof_token", identityProofJson.jwt, () => {
      getProofToken();
      console.log("proof_token saved", identityProofJson.jwt);
    });

    console.log("generateAuthTX", refreshIdentityProof);
  };

  const getProofToken = async () => {
    AsyncStorage.getItem("proof_token", (error, proofToken) => {
      if (error) {
        console.log("error", error);
      } else if (proofToken) {
        setProofToken(proofToken);
        console.log("proof_token saved", proofToken);
      }
    });
  };

  const clearProofToken = async () => {
    await AsyncStorage.removeItem("proof_token", () => {
      setProofToken(null);
      console.log("proof_token cleared");
    });
  };

  const requestCatPict = async () => {
    const catPict = await fetch(
      `https://cataas.com/cat?uid=${new Date().getTime()}`
    );
    setCatPict(catPict.url);
  };

  useEffect(() => {
    getProofToken();
  }, []);

  return (
    <View style={{gap: 10, padding: 10}}>
      <ThemedText>Settings</ThemedText>
      {proofToken ? (
        <View style={{flexDirection: "row", alignItems: "center", gap: 10}}>
          <IconSymbol color="green" name="checkmark.circle.fill" />
          <ThemedText>JWT: {proofToken.slice(0, 20)}...</ThemedText>
        </View>
      ) : (
        <View style={{flexDirection: "row", alignItems: "center", gap: 10}}>
          <IconSymbol color="red" name="x.circle.fill" />
          <ThemedText>JWT proof token not found</ThemedText>
        </View>
      )}
      <View style={{gap: 10, flexDirection: "row"}}>
        <ThemedButton title="Clear proof token" onPress={clearProofToken} />
        <ThemedButton title="Get proof token" onPress={handleGenerateAuth} />
      </View>
      <View>
        <View
          style={{
            width: WIDTH - 20,
            height: WIDTH - 20,
            overflow: "hidden",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {catPict && (
            <>
              {proofToken ? (
                <Image
                  ref={imageRef}
                  source={{
                    uri: catPict,
                  }}
                  style={{width: WIDTH, height: WIDTH}}
                  contentFit="contain"
                />
              ) : (
                <ThemedText>
                  No more cat picture for you, get a proof token
                </ThemedText>
              )}
            </>
          )}
        </View>
        <ThemedButton
          disabled={!proofToken}
          title="Get exclusive cat picture"
          onPress={requestCatPict}
        />
      </View>
    </View>
  );
}
