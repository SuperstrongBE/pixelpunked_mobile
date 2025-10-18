import {IconSymbol} from "@/components/ui/IconSymbol";
import {ThemedButton} from "@/components/ui/ThemedButton";

import {CameraType, CameraView, useCameraPermissions} from "expo-camera";
import {useRef, useState} from "react";
import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import {cropImage} from "@/utils/image";
import {router, useFocusEffect} from "expo-router";

const WIDTH = Dimensions.get("window").width;

export default function AddPostScreen() {
  const cameraRef = useRef<CameraView>(null);

  const [facing, setFacing] = useState<CameraType>("back");
  const [permission, requestPermission] = useCameraPermissions();
  const [isFocused, setIsFocused] = useState(false);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [timerCount, setTimerCount] = useState(0);

  function toggleCameraFacing() {
    setFacing(current => (current === "back" ? "front" : "back"));
  }

  function toggleTimer() {
    setIsTimerActive(current => !current);
  }

  async function wait(count: number) {
    const promises = [];
    for (let i = 0; i < count; i++) {
      promises.push(
        new Promise(resolve => setTimeout(resolve, 1000 * (i + 1))).then(() => {
          setTimerCount(i + 1);
        })
      );
    }
    promises.push(
      new Promise(resolve => setTimeout(resolve, 1000 * (count + 1))).then(
        () => {
          setTimerCount(count);
        }
      )
    );
    await Promise.all(promises);
  }

  const takePicture = async () => {
    if (isTimerActive) {
      await wait(3);
    }

    const photo = await cameraRef.current?.takePictureAsync({quality: 0.5});
    if (!photo) {
      return;
    }
    setTimerCount(0);
    const croppedImageUri = await cropImage(photo);
    if (!croppedImageUri) {
      return;
    }
    console.log("croppedImageUri", croppedImageUri.uri);
    router.push({
      pathname: "/(protected)/(tabs)/(add-post)/post",
      params: {
        uri: croppedImageUri.uri ?? null,
      },
    });
  };

  useFocusEffect(() => {
    setIsFocused(true);
    return () => {
      setIsFocused(false);
    };
  });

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
        {isTimerActive && timerCount > 0 && (
          <View style={styles.timerContainer}>
            <Text style={styles.timerText}>{timerCount}</Text>
          </View>
        )}
        <CameraView
          active={isFocused}
          animateShutter={true}
          ref={cameraRef}
          style={styles.camera}
          facing={facing}
        ></CameraView>
        <View style={styles.cameraImageAspectRatioFrameTop}></View>
        <View style={styles.cameraImageAspectRatioFrameBottom}></View>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.cameraControlButton}
          onPress={toggleCameraFacing}
        >
          <IconSymbol name="camera.rotate" size={24} color="white" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.captureButton} onPress={takePicture}>
          <View style={styles.captureButtonInner}></View>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.cameraControlButton,
            {opacity: isTimerActive ? 1 : 0.3},
          ]}
          onPress={toggleTimer}
        >
          <IconSymbol name="timer" size={24} color="white" />
        </TouchableOpacity>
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
  timerContainer: {
    zIndex: 100,
    position: "absolute",
    top: 0,
    left: 0,
    width: WIDTH,
    height: WIDTH * 1.33,
    opacity: 0.5,
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
  },
  timerText: {
    fontSize: 120,
    color: "white",
    fontWeight: "bold",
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
  cameraControlButton: {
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
