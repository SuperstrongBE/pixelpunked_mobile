import {useState} from "react";
import {Dimensions, StyleSheet, View} from "react-native";
import {Switch} from "react-native-gesture-handler";
import {ThemedText} from "../../ThemedText";
import {TextArea} from "../forms/TextArea";
import {ThemedButton} from "../ThemedButton";

interface EnhanceActionSheetProps {
  onComplete: () => void;
  prompt: string;
  promptChange: (prompt: string) => void;
}

const WIDTH = Dimensions.get("window").width;

export function EnhanceActionSheet({
  onComplete,
  prompt,
  promptChange,
}: EnhanceActionSheetProps) {
  const [savePrompt, setSavePrompt] = useState(false);
  return (
    <View style={styles.enhanceModalContent}>
      <TextArea
        style={styles.enhancePromptInput}
        placeholder="Prompt some magic..."
        value={prompt}
        onChangeText={promptChange}
      />
      <View style={styles.enhanceModalControls}>
        <Switch value={savePrompt} onValueChange={setSavePrompt} />
        <ThemedText>Save Prompt</ThemedText>
      </View>
      <ThemedButton title="Enhance" onPress={onComplete} />
    </View>
  );
}

const styles = StyleSheet.create({
  enhancePromptInput: {
    flexGrow: 1,
    flexShrink: 0,
    width: WIDTH - 20,
    borderRadius: 16,
    padding: 10,
    borderWidth: 1,
    borderColor: "#333333",
    wordWrap: "break-word",
  },
  enhanceModalControls: {
    width: "100%",
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  enhanceModalContent: {
    flex: 1,
    flexGrow: 1,
    flexShrink: 0,

    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: 10,
    gap: 10,
  },
});
