import {ThemedText} from "@/components/ThemedText";
import {useXPRAuth} from "@/components/providers/XPRProvider";
import {ActionSheetBaseView} from "@/components/ui/action-sheets/ActionSheetBaseView";
import {useConfig} from "@/hooks/api/useConfig";
import {useThemeColor} from "@/hooks/useThemeColor";
import {escrow} from "@/services/contracts/escrow";
import {TouchableOpacity, View} from "react-native";

interface EscrowActionSheetProps {
  onComplete: () => void;
  baseAmount: string;
}

export function EscrowActionSheet({
  onComplete,
  baseAmount,
}: EscrowActionSheetProps) {
  const {session, setReturnUrl} = useXPRAuth();
  const {data: config} = useConfig();
  console.log("config", config);
  const buttonColor = useThemeColor({}, "tint");
  async function onEscrow(amount: string) {
    if (!session) return;
    setReturnUrl("futureshitmobile:///(protected)/(tabs)/(add-post)/post");
    await escrow(session, amount)?.catch(err => {
      console.log("escrow error", err);
    });
    onComplete();
  }

  const ExcrowButton = ({amount}: {amount: string}) => {
    return (
      <TouchableOpacity
        style={{borderRadius: 3, padding: 10, backgroundColor: buttonColor}}
        onPress={() => onEscrow(amount)}
      >
        <ThemedText>{amount}</ThemedText>
      </TouchableOpacity>
    );
  };

  return (
    <ActionSheetBaseView>
      <ThemedText type="subtitle">Low escrow balance</ThemedText>
      <ThemedText>
        Escrow / generate services requires{" "}
        {parseFloat(config?.config.generationPrice ?? "0")} XPR per request.
      </ThemedText>
      <View
        style={{
          flexDirection: "row",
          gap: 10,
          width: "100%",
          justifyContent: "space-between",
        }}
      >
        <ExcrowButton
          amount={`${parseFloat(config?.config.generationPrice ?? "0")} XPR`}
        />
        <ExcrowButton
          amount={`${
            parseFloat(config?.config.generationPrice ?? "0") * 2
          } XPR`}
        />
        <ExcrowButton
          amount={`${
            parseFloat(config?.config.generationPrice ?? "0") * 5
          } XPR`}
        />
        <ExcrowButton
          amount={`${
            parseFloat(config?.config.generationPrice ?? "0") * 10
          } XPR`}
        />
      </View>
    </ActionSheetBaseView>
  );
}
