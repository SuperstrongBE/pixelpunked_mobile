import {ThemedText} from "@/components/ThemedText";
import {useThemeColor} from "@/hooks/useThemeColor";
import {StyleSheet, TouchableOpacity} from "react-native";
import {IconSymbol} from "../IconSymbol";

interface MintButtonProps {
  price: string;
  templateId: string;
  onMintPress: (price: string, templateId: string) => void;
}
export function MintButton({price, templateId, onMintPress}: MintButtonProps) {
  const borderColor = useThemeColor({}, "lowContrast");

  const styles = StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      padding: 5,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: borderColor,
    },
    image: {
      width: 40,
      height: 40,
      borderRadius: 40,
    },
  });

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onMintPress(price, templateId)}
    >
      <IconSymbol color="#ffffff" name="hammer" size={24} />
      <ThemedText style={{fontSize: 13, fontWeight: "bold"}}>
        {price}
      </ThemedText>
    </TouchableOpacity>
  );
}
