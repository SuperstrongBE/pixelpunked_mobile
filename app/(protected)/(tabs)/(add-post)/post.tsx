import {useXPRAuth} from "@/components/providers/XPRProvider";
import {ThemedText} from "@/components/ThemedText";
import {EnhanceActionSheet} from "@/components/ui/action-sheets/EnhanceActionSheet";
import {EscrowActionSheet} from "@/components/ui/action-sheets/EscrowActionSheet";
import {
  DragableModal,
  DragableModalHandle,
} from "@/components/ui/DragableModal/DragableModal";
import {CurrencyInput} from "@/components/ui/forms/CurrencyInput";
import {TextArea} from "@/components/ui/forms/TextArea";
import {Input} from "@/components/ui/forms/TextInput";
import {IconSymbol} from "@/components/ui/IconSymbol";
import {ThemedButton} from "@/components/ui/ThemedButton";
import {useAccount} from "@/hooks/api/useAccount";
import {useConfig} from "@/hooks/api/useConfig";
import {useImageCache} from "@/hooks/images/useImageCache";
import {useKeyboardProgressAnimation} from "@/hooks/useKeyboardAnimation";
import {TemplateInfo} from "@/interfaces/post";
import {AIStatus, PostStatus} from "@/interfaces/post-status";
import {sendEnhance} from "@/services/api/ai/sendEnhance";
import {newPost} from "@/services/contracts/newPost";
import {sendFileToIpfs} from "@/services/ipfs/sendFile";
import {useQueryClient} from "@tanstack/react-query";
import {Image} from "expo-image";
import {router, useLocalSearchParams} from "expo-router";
import {useRef, useState} from "react";
import {
  Alert,
  Dimensions,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import {KeyboardGestureArea} from "react-native-keyboard-controller";
import Reanimated, {useAnimatedProps} from "react-native-reanimated";

const WIDTH = Dimensions.get("window").width;

export default function Post() {
  const queryClient = useQueryClient();
  const {data: config} = useConfig();
  const {session} = useXPRAuth();
  const {data: account} = useAccount(session?.auth.actor.toString());
  const params = useLocalSearchParams();
  const {inset, offset} = useKeyboardProgressAnimation();
  const modalRef = useRef<DragableModalHandle>(null);
  const [postStatus, setPostStatus] = useState<PostStatus>(PostStatus.IDLE);
  const [aiStatus, setAiStatus] = useState<AIStatus>(AIStatus.IDLE);
  const [modalVisible, setModalVisible] = useState(false);
  const scrollViewPreviewRef = useRef<ScrollView>(null);
  const [enhancePrompt, setEnhancePrompt] = useState("");

  const [imageUri, setImageUri] = useState<string | null>(params.uri as string);
  const [enhanceImageUri, setEnhanceImageUri] = useState<string[] | null>([]);
  const [templateInfo, setTemplateInfo] = useState<TemplateInfo>({
    title: "",
    description: "",
    price: "",
  });
  const {downloadImageToCache} = useImageCache();

  const hasEscrow =
    parseFloat(account?.escrowed ?? "0") >=
    parseFloat(config?.config.generationPrice ?? "0");

  const runEnhance = async () => {
    modalRef.current?.closeModal();
    setAiStatus(AIStatus.ENHANCING);
    const response = await sendEnhance(
      imageUri as string,
      enhancePrompt,
      session?.auth.actor.toString() as string
    ).catch(error => {
      console.log("enhance error", error);
      Alert.alert("Failed to enhance", error.message, [
        {text: "Retry", onPress: runEnhance},
        {
          text: "Cancel",
          onPress: () => {
            setAiStatus(AIStatus.IDLE);
          },
        },
      ]);
      setAiStatus(AIStatus.IDLE);
      return;
    });

    const cachedImage = await downloadImageToCache(response.url);
    setEnhanceImageUri(prev => [...(prev ?? []), cachedImage.uri]);
    setAiStatus(AIStatus.COMPLETED);
    setTimeout(() => {
      setAiStatus(AIStatus.IDLE);
    }, 2000);
  };

  const postImage = async () => {
    if (!params.uri) return;
    if (!session) return;
    if (!account) return;

    setPostStatus(PostStatus.UPLOADING);
    const imagePath = enhanceImageUri?.[enhanceImageUri.length - 1] ?? imageUri;
    const response = await sendFileToIpfs(imagePath as string);
    if (!response) return;
    setPostStatus(PostStatus.TRANSACTING);
    const post = await newPost(
      session,
      response,
      templateInfo.title,
      templateInfo.description,
      account.collection,
      templateInfo.price
    ).catch(error => {
      Alert.alert("Failed to post", error.message);
      setPostStatus(PostStatus.FAILED);
      return null;
    });
    if (!post) return;
    setTimeout(() => {
      setPostStatus(PostStatus.COMPLETED);
      router.push("/succeed");
    }, 1000);
  };

  const props = useAnimatedProps(() => ({
    contentInset: {
      bottom: inset.value,
    },
    contentOffset: {
      x: 0,
      y: offset.value,
    },
  }));
  return (
    <KeyboardGestureArea
      style={styles.container}
      interpolator="ios"
      enableSwipeToDismiss={true}
    >
      <Reanimated.ScrollView
        contentInsetAdjustmentBehavior="never"
        keyboardDismissMode="interactive"
        contentContainerStyle={{flex: 1, position: "relative", gap: 10}}
        animatedProps={props as any}
      >
        <DragableModal
          ref={modalRef}
          title="Enhance"
          height={300}
          visible={modalVisible}
          expanded={true}
          onCloseComplete={() => {
            setModalVisible(false);
          }}
        >
          {!hasEscrow ? (
            <EscrowActionSheet
              onComplete={() => {
                queryClient.invalidateQueries({queryKey: ["account"]});
              }}
              baseAmount="100"
            ></EscrowActionSheet>
          ) : (
            <EnhanceActionSheet
              prompt={enhancePrompt}
              promptChange={setEnhancePrompt}
              onComplete={runEnhance}
            ></EnhanceActionSheet>
          )}
        </DragableModal>
        <ScrollView
          ref={scrollViewPreviewRef}
          horizontal={true}
          pagingEnabled={true}
          showsHorizontalScrollIndicator={false}
          disableIntervalMomentum={true}
          snapToInterval={WIDTH}
          style={styles.preview}
        >
          <View style={styles.originalImageContainer}>
            <Image
              source={{uri: params.uri as string}}
              style={styles.previewImage}
              onLoadEnd={() => {}}
            />
            <View style={styles.enhanceButton}>
              <TouchableOpacity
                style={styles.enhanceButtonInner}
                onPress={() => {
                  console.log("open modal", modalRef.current);
                  setModalVisible(true);
                }}
              >
                <IconSymbol name="sparkles" size={24} color="white" />
                <ThemedText>Enhance</ThemedText>
              </TouchableOpacity>
            </View>
          </View>

          {enhanceImageUri &&
            enhanceImageUri.map(uri => (
              <Image
                key={uri}
                source={{uri: uri}}
                style={styles.previewImage}
                onLoadEnd={() => {
                  console.log("onLoadEnd", uri);
                  scrollViewPreviewRef.current?.scrollToEnd({animated: true});
                }}
              />
            ))}
        </ScrollView>

        <View style={styles.formContainer}>
          <Input
            placeholder="Title"
            onChangeText={text => {
              setTemplateInfo(prev => ({...prev, title: text}));
            }}
            value={templateInfo?.title ?? ""}
          />
          <TextArea
            placeholder="Description"
            onChangeText={text => {
              setTemplateInfo(prev => ({...prev, description: text}));
            }}
            value={templateInfo?.description ?? ""}
          />
          <CurrencyInput
            placeholder="Mint Price"
            onChangeText={text => {
              setTemplateInfo(prev => ({...prev, price: text}));
            }}
            value={templateInfo?.price ?? ""}
          />
        </View>
        <View style={styles.footerContainer}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => {
              router.back();
            }}
          >
            <IconSymbol name="arrow.left" size={24} color="white" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.postSubmitButton} onPress={postImage}>
            <ThemedText>Post</ThemedText>
          </TouchableOpacity>
        </View>
      </Reanimated.ScrollView>
      {postStatus === PostStatus.UPLOADING && (
        <View style={styles.previewProcessBackdrop}>
          <ThemedText style={styles.previewProcessBackdropText}>
            Uploading...
          </ThemedText>
        </View>
      )}
      {postStatus === PostStatus.TRANSACTING && (
        <View style={styles.previewProcessBackdrop}>
          <ThemedText style={styles.previewProcessBackdropText}>
            Transacting...
          </ThemedText>
        </View>
      )}
      {postStatus === PostStatus.COMPLETED && (
        <View style={styles.previewProcessBackdrop}>
          <ThemedText style={styles.previewProcessBackdropText}>
            Completed
          </ThemedText>
        </View>
      )}
      {postStatus === PostStatus.FAILED && (
        <View style={styles.previewProcessBackdrop}>
          <ThemedText style={styles.previewProcessBackdropText}>
            Failed
          </ThemedText>
          <ThemedButton title="Retry" onPress={postImage} />
        </View>
      )}
      {aiStatus === AIStatus.ENHANCING && (
        <View style={styles.previewProcessBackdrop}>
          <ThemedText style={styles.previewProcessBackdropText}>
            Enhancing...
          </ThemedText>
        </View>
      )}
      {aiStatus === AIStatus.FAILED && (
        <View style={styles.previewProcessBackdrop}>
          <ThemedText style={styles.previewProcessBackdropText}>
            Failed to enhance
          </ThemedText>
          <ThemedButton title="Retry" onPress={runEnhance} />
          <ThemedButton
            title="Cancel"
            onPress={() => {
              setAiStatus(AIStatus.IDLE);
            }}
          />
        </View>
      )}
    </KeyboardGestureArea>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
    height: "100%",
    flex: 1,
    gap: 50,
  },
  message: {
    textAlign: "center",
    paddingBottom: 10,
  },
  preview: {
    flexGrow: 0,
    flexShrink: 1,
    position: "relative",
    height: WIDTH,
    overflow: "hidden",
  },
  originalImageContainer: {
    overflow: "hidden",
    position: "relative",
    width: WIDTH,
    height: WIDTH,
  },
  previewImage: {
    width: WIDTH,
    height: WIDTH * 1.25,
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

  previewProcessBackdrop: {
    position: "absolute",
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  previewProcessBackdropText: {
    borderWidth: 1,
    borderColor: "white",
    padding: 10,
    borderRadius: 100,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },

  formContainer: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 10,
    gap: 10,
  },

  footerContainer: {
    flexGrow: 0,
    flexShrink: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: WIDTH,
    paddingBottom: 10,
    paddingHorizontal: 10,
  },

  backButton: {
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

  postSubmitButton: {
    padding: 10,
    borderRadius: 10,
    backgroundColor: "blue",
  },

  statusContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flex: 1,
    zIndex: 1000,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
});
