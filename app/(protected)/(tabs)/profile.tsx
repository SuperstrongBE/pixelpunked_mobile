import {ThemedText} from "@/components/ThemedText";
import {XRPLogoutButton} from "@/components/ui/XRPLogoutButton";
import {View} from "react-native";

export default function Profile() {
  return (
    <View>
      <ThemedText>Profile</ThemedText>
      <XRPLogoutButton />
    </View>
  );
}
