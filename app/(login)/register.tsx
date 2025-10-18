import {useXPRAuth} from "@/components/providers/XPRProvider";
import {ThemedText} from "@/components/ThemedText";
import {getIdentityProof} from "@/services/api/auth/identity-proof";
import {registerAccount} from "@/services/contracts/registerAccount";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {router} from "expo-router";
import {Button, View} from "react-native";

export default function Regsiter() {
  const {session, logout, setReturnUrl} = useXPRAuth();

  const handleRegister = async () => {
    try {
      setReturnUrl("futureshitmobile:///(login)/register");
      const res = await registerAccount(session);
      if (res && res.transaction.actions) {
        console.log("res", JSON.stringify(res, null, 2));
        const proofCall = await getIdentityProof({
          signer: {
            actor: session?.auth.actor.toString()!,
            permission: session?.auth.permission.toString()!,
            public_key: session?.publicKey.toString()!,
          },
          transaction: res.resolvedTransaction,
          signatures: res.signatures.map(signature => signature.toString()),
        });
        if (proofCall.status === 200) {
          const proofCallJson = await proofCall.json();
          await AsyncStorage.setItem("proof_token", proofCallJson.jwt);
          console.log("proofCall", JSON.stringify(proofCallJson, null, 2));
          router.push("/(login)/verify");
        }
      }
    } catch (error) {
      console.log("Register TX error ", error);
    }
  };

  const handleLogout = async () => {
    await logout();
    router.push({pathname: "/(login)"});
  };

  return (
    <View>
      <ThemedText>Your account is not registered</ThemedText>
      <ThemedText>Please register to continue</ThemedText>
      <Button title="Register" onPress={handleRegister} />
      <Button title="Logout" onPress={handleLogout} />
      <ThemedText>Register {session?.auth.actor.toString()}</ThemedText>
    </View>
  );
}
