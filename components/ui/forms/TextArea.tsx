import {useThemeColor} from "@/hooks/useThemeColor";
import {StyleSheet, TextInput, TextInputProps} from "react-native";

interface TextAreaProps extends TextInputProps {
  value: string;
  onChangeText: (text: string) => void;
}

export function TextArea({placeholder, value, onChangeText}: TextAreaProps) {
  const inputColor = useThemeColor({}, "text");
  const inputBackground = useThemeColor({}, "background");
  const inputBorder = useThemeColor({}, "lowContrast");

  const styles = StyleSheet.create({
    input: {
      flex: 1,
      flexGrow: 1,
      flexShrink: 0,
      backgroundColor: inputBackground,
      color: inputColor,
      borderWidth: 1,
      borderColor: inputBorder,
      borderRadius: 10,
      padding: 10,
      width: "100%",
      minHeight: 120,
    },
  });

  return (
    <TextInput
      style={styles.input}
      multiline
      numberOfLines={4}
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
    />
  );
}
