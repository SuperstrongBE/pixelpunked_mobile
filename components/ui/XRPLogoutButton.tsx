import {useXPRAuth} from "@/components/providers/XPRProvider";
import {router} from "expo-router";
import {Button} from "react-native";

export function XRPLogoutButton() {
  const {logout} = useXPRAuth();

  const handleLogout = async () => {
    await logout();
    router.replace("/(login)");
  };

  return <Button title="Logout" onPress={handleLogout} />;
}
