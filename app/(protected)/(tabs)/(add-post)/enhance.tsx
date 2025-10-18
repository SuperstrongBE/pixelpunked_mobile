import {IconSymbol} from "@/components/ui/IconSymbol";
import {useKeyboardProgressAnimation} from "@/hooks/useKeyboardAnimation";
import {sendEnhance} from "@/services/api/ai/sendEnhance";
import {Image} from "expo-image";
import {useLocalSearchParams} from "expo-router";
import {useCallback, useState} from "react";
import {
  Button,
  Dimensions,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {KeyboardGestureArea} from "react-native-keyboard-controller";
import Reanimated, {useAnimatedProps} from "react-native-reanimated";

const WIDTH = Dimensions.get("window").width;

export default function Enhance() {
  const params = useLocalSearchParams();
  const [prompt, setPrompt] = useState<string>("");
  const [generatedUri, setGeneratedUri] = useState<string | null>(
    params.uri as string
  );
  console.log(params);

  const {height, inset, offset} = useKeyboardProgressAnimation();

  const props = useAnimatedProps(() => ({
    contentInset: {
      bottom: inset.value,
    },
    contentOffset: {
      x: 0,
      y: offset.value,
    },
  }));

  const sendFile = useCallback(async () => {
    const result = await sendEnhance(params.uri as string, prompt);

    setGeneratedUri(result.url);
  }, [prompt, params.uri]);

  return (
    <KeyboardGestureArea
      style={styles.container}
      interpolator="ios"
      enableSwipeToDismiss={true}
    >
      <Reanimated.ScrollView
        contentInsetAdjustmentBehavior="never"
        keyboardDismissMode="interactive"
        contentContainerStyle={{flex: 1}}
        animatedProps={props as any}
      >
        <Image source={{uri: generatedUri}} style={styles.image} />

        <TextInput
          placeholder="Caption"
          style={styles.textInput}
          multiline
          numberOfLines={4}
          value={prompt}
          onChangeText={setPrompt}
        />
        <View style={styles.postSubmitButton}>
          <TouchableOpacity style={styles.flipButton} onPress={() => {}}>
            <IconSymbol name="arrow.left" size={24} color="white" />
          </TouchableOpacity>
          <Button title="Run AI" onPress={sendFile} />
        </View>
      </Reanimated.ScrollView>
    </KeyboardGestureArea>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    gap: 10,
  },
  image: {
    width: WIDTH,
    height: WIDTH * 1.25,
  },
  flipButton: {
    flexShrink: 0,
    flexGrow: 0,
    alignItems: "center",
    justifyContent: "center",
    width: 50,
    height: 50,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: "white",
  },
  postSubmitContainer: {
    flex: 1,
    width: "100%",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
    padding: 10,
  },
  textInput: {
    flex: 1,
    width: WIDTH,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#333333",
  },
  postSubmitButton: {
    width: "100%",
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
});
