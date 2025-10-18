import {useThemeColor} from "@/hooks/useThemeColor";
import {
  StyleSheet,
  TouchableOpacity,
  TouchableOpacityProps,
} from "react-native";
import {ThemedText} from "../ThemedText";

interface ThemedButtonProps extends TouchableOpacityProps {
  title: string;
}

export const ThemedButton = ({title, onPress, ...props}: ThemedButtonProps) => {
  const backgroundColor = useThemeColor({}, "tint");
  const textColor = useThemeColor({}, "text");

  const styles = StyleSheet.create({
    button: {
      backgroundColor: backgroundColor,
      color: textColor,
      padding: 10,
      borderRadius: 10,
      paddingHorizontal: 20,
      minHeight: 50,
      alignItems: "center",
      justifyContent: "center",
      flex: 1,
      opacity: props.disabled ? 0.5 : 1,
    },
  });

  return (
    <TouchableOpacity {...props} onPress={onPress} style={styles.button}>
      <ThemedText>{title}</ThemedText>
    </TouchableOpacity>
  );
};
