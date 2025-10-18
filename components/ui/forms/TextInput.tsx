import {useThemeColor} from "@/hooks/useThemeColor";
import {StyleSheet, TextInput, TextInputProps} from "react-native";

interface InputProps extends TextInputProps {
  onChangeText: (text: string) => void;
}

export function Input({onChangeText, ...props}: InputProps) {
  const inputColor = useThemeColor({}, "text");
  const inputBackground = useThemeColor({}, "background");
  const inputBorder = useThemeColor({}, "lowContrast");

  const styles = StyleSheet.create({
    input: {
      flex: 1,
      flexGrow: 0,
      flexShrink: 0,
      backgroundColor: inputBackground,
      color: inputColor,
      borderWidth: 1,
      borderColor: inputBorder,
      borderRadius: 10,
      padding: 10,
      width: "100%",
      minHeight: 50,
    },
  });

  return (
    <TextInput {...props} style={styles.input} onChangeText={onChangeText} />
  );
}
