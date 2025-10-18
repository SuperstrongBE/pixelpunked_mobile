import {ThemedText} from "@/components/ThemedText";
import {useThemeColor} from "@/hooks/useThemeColor";
import {StyleSheet, TextInput, View} from "react-native";

export function CurrencyInput({
  placeholder,
  value,
  onChangeText,
}: {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
}) {
  const inputColor = useThemeColor({}, "text");
  const inputBackground = useThemeColor({}, "background");
  const inputBorder = useThemeColor({}, "lowContrast");

  const styles = StyleSheet.create({
    inputContainer: {
      flex: 1,
      flexGrow: 0,
      width: "100%",
      minHeight: 50,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: inputBackground,
      borderColor: inputBorder,
      borderWidth: 1,
      borderRadius: 10,
    },
    input: {
      flex: 1,
      flexGrow: 1,
      flexShrink: 0,
      color: inputColor,
      borderRadius: 10,
      padding: 10,

      minHeight: 50,
    },
    currencySymbol: {
      flex: 1,
      flexGrow: 0,
      minWidth: 50,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: inputBackground,
      paddingHorizontal: 10,
      borderLeftWidth: 1,
      borderColor: inputBorder,
    },
  });

  return (
    <View style={styles.inputContainer}>
      <TextInput
        keyboardType="numeric"
        style={styles.input}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
      />
      <View style={styles.currencySymbol}>
        <ThemedText>XPR</ThemedText>
      </View>
    </View>
  );
}
