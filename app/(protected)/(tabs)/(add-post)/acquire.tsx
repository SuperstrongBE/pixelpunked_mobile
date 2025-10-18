import {ThemedButton} from "@/components/ui/ThemedButton";

import {useCameraPermissions} from "expo-camera";
import {Dimensions, StyleSheet, Text, View} from "react-native";

const WIDTH = Dimensions.get("window").width;

export default function AcquireScreen() {
  const [permission, requestPermission] = useCameraPermissions();

  const importImage = async () => {
    console.log("import");
  };

  if (!permission) {
    // Camera permissions are still loading.
    return <View />;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={styles.container}>
        <Text style={styles.message}>
          We need your permission to show the camera
        </Text>
        <ThemedButton onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.cameraContainer}>
        <View style={styles.cameraImage}>
          <Text>Import</Text>
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <ThemedButton onPress={importImage} title="Import" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: "100%",
    flex: 1,
  },
  message: {
    textAlign: "center",
    paddingBottom: 10,
  },
  cameraContainer: {
    width: WIDTH,
    height: WIDTH * 1.33,
    position: "relative",
  },
  camera: {
    position: "relative",
    width: WIDTH,
    height: WIDTH * 1.33,
    overflow: "hidden",
  },
  cameraImage: {
    width: WIDTH,
    height: WIDTH * 1.33,
  },
  cameraImageAspectRatioFrameTop: {
    position: "absolute",
    top: 0,
    left: 0,
    width: WIDTH,
    height: (WIDTH * 1.33 - WIDTH) / 2,
    backgroundColor: "rgba(0,0,0,0.7)",
  },
  cameraImageAspectRatioFrameBottom: {
    position: "absolute",
    bottom: 0,
    left: 0,
    width: WIDTH,
    height: (WIDTH * 1.33 - WIDTH) / 2,
    backgroundColor: "rgba(0,0,0,0.7)",
  },
  buttonContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
  },
  captureButton: {
    alignItems: "center",
    justifyContent: "center",
    width: 80,
    height: 80,
    borderRadius: 80,
    borderWidth: 3,
    borderColor: "white",
  },
  captureButtonInner: {
    width: 64,
    height: 64,
    borderRadius: 64,
    backgroundColor: "white",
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
  text: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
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
    width: WIDTH,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#333333",
    wordWrap: "break-word",
  },
  postSubmitButton: {
    width: "100%",
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  uploadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  transactingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  completedContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  failedContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  enhanceButton: {
    position: "absolute",
    right: 10,
    bottom: 10,
    backgroundColor: "red",
    borderRadius: 10,
    padding: 10,
  },
  enhanceButtonInner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },
});
