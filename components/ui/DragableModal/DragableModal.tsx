import {
  forwardRef,
  ReactNode,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";
import {
  Dimensions,
  Keyboard,
  Modal,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import {
  useGenericKeyboardHandler,
  useKeyboardState,
} from "react-native-keyboard-controller";

import {useThemeColor} from "@/hooks/useThemeColor";
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from "react-native-gesture-handler";
import Animated, {
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import {ThemedText} from "../../ThemedText";

const useKeyboardAnimatedHandler = () => {
  const keyboardHeight = useSharedValue(0);

  useGenericKeyboardHandler(
    {
      onMove: ({height}) => {
        "worklet";

        keyboardHeight.value = height;
      },
      onEnd: ({height}) => {
        "worklet";
        keyboardHeight.value = height;
      },
    },
    [keyboardHeight]
  );
  return {
    height: keyboardHeight,
  };
};
const HEADER_HEIGHT = 50;
const HEADER_PADDING = 10;
const CONTENT_BORDER_WIDTH = 1;
const LAYOUT_OFFSET = CONTENT_BORDER_WIDTH * 2; // Top and bottom borders
const MAX_HEIGHT = Dimensions.get("window").height - HEADER_HEIGHT * 2;

export type DragableModalHandle = {
  closeModal: (onFinish?: () => void) => void;
  openModal: () => void;
};

interface DragableModalProps {
  visible?: boolean;
  expanded?: boolean;
  expandable?: boolean;
  children?: ReactNode;
  title?: string;
  height?: number;
  onCloseComplete?: () => void;
}

export const DragableModal = forwardRef<
  DragableModalHandle,
  DragableModalProps
>(
  (
    {
      children,
      onCloseComplete,
      visible = false,
      title,
      expanded = false,
      expandable = true,
      height,
    },
    ref
  ) => {
    const headerColor = useThemeColor({}, "header");
    const backgroundColor = useThemeColor({}, "background");
    const innerContentRef = useRef<View>(null);
    const contentWrapperRef = useRef<ScrollView>(null);
    const styles = StyleSheet.create({
      modalContainer: {
        zIndex: 1000,
        flex: 1,
        height: 200,
      },
      modalHeader: {
        backgroundColor: headerColor,
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
        height: HEADER_HEIGHT,

        padding: 10,
        gap: 10,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
      },
      modalHeaderHandle: {
        width: 40,
        height: 4,
        borderRadius: 2,
        backgroundColor: "#999",
      },
      modalHeaderText: {
        fontSize: 16,
        fontWeight: "bold",
      },
      modalBackdrop: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "#000000",
      },
      modalContent: {
        flex: 1,
        flexGrow: 1,
        flexShrink: 0,
        flexDirection: "column",
        backgroundColor: backgroundColor,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
        overflow: "hidden",
      },
      modalContentInner: {},
    });

    const {isVisible: isKeyboardVisible} = useKeyboardState();
    const {bottom: safeBottom, top: safeTop} = useSafeAreaInsets();

    const modalMaxHeight =
      Dimensions.get("window").height - safeTop - safeBottom;
    const modalContentHeight = useSharedValue(0);
    const keyboardHandler = useKeyboardAnimatedHandler();

    const expandRatio = useSharedValue(0);
    const gestureMove = useSharedValue(0);
    const backdropOpacity = useSharedValue(0);
    const isExpanded = useSharedValue(false);

    const contentStyle = useAnimatedStyle(() => {
      const modalWithKeyboardHeight =
        modalContentHeight.value +
        keyboardHandler.height.value +
        HEADER_HEIGHT +
        safeBottom;

      const expandedHeight =
        Math.min(
          modalWithKeyboardHeight - keyboardHandler.height.value,
          modalMaxHeight - keyboardHandler.height.value
        ) * expandRatio.value;

      return {
        position: "absolute",
        bottom: 0,
        flex: 0,
        width: "100%",
        height: expandedHeight,
        transform: [{translateY: gestureMove.value}],
        marginBottom: keyboardHandler.height.value,
      };
    }, [innerContentRef]);

    const backdropStyle = useAnimatedStyle(() => {
      const opacity = interpolate(backdropOpacity.value, [0, 1], [0, 0.7]);
      return {
        opacity,
      };
    });

    const tapGesture = Gesture.Tap().onEnd(() => {
      isExpanded.value = !isExpanded.value;
      if (isKeyboardVisible) isExpanded.value = true;
    });

    const panGesture = Gesture.Pan()
      .onUpdate(evt => {
        if (evt.translationY < 0) return;
        gestureMove.value = evt.translationY;
        if (evt.translationY > 80) {
          expandRatio.value = withTiming(0, {duration: 250}, finished => {
            if (finished) {
              if (onCloseComplete) runOnJS(onCloseComplete)();
            }
          });
          backdropOpacity.value = withSpring(0, {stiffness: 200, damping: 50});
        }
      })
      .onEnd(() => {
        gestureMove.value = withSpring(0, {stiffness: 200, damping: 50});
      });

    const gestureHandler = Gesture.Simultaneous(tapGesture, panGesture);

    useImperativeHandle(ref, () => ({
      openModal,
      closeModal: (onFinish?: () => void) => {
        expandRatio.value = withTiming(0, {duration: 250}, finished => {
          if (finished) {
            if (onFinish) runOnJS(onFinish)();
            if (onCloseComplete) runOnJS(onCloseComplete)();
          }
        });
        backdropOpacity.value = withTiming(0, {duration: 250});
      },
    }));

    useEffect(() => {
      if (visible) {
        expandRatio.value = withTiming(expanded || isKeyboardVisible ? 1 : 1, {
          duration: 250,
        });
        backdropOpacity.value = withTiming(1, {duration: 250});
      }
    }, [visible, expandRatio, backdropOpacity, isKeyboardVisible, expanded]);

    // Handle content measurement with multiple strategies to avoid 0 measurements

    const openModal = useCallback(() => {
      Keyboard.dismiss();
      setTimeout(() => {
        isExpanded.value = false;
        gestureMove.value = 0;
        expandRatio.value = 0;
        expandRatio.value = withTiming(1, {duration: 250});
        backdropOpacity.value = withTiming(1, {duration: 250});
      }, 100);
    }, [expandRatio, gestureMove, backdropOpacity, isExpanded]);

    return (
      <Modal
        statusBarTranslucent
        transparent
        visible={visible}
        onRequestClose={() => {
          expandRatio.value = withTiming(0, {duration: 250}, finished => {
            if (finished && onCloseComplete) runOnJS(onCloseComplete)();
          });
        }}
        onDismiss={() => {
          expandRatio.value = withTiming(0, {duration: 250}, finished => {
            if (finished && onCloseComplete) runOnJS(onCloseComplete)();
          });
        }}
      >
        <GestureHandlerRootView>
          <View style={styles.modalContainer}>
            <Animated.View
              onTouchEnd={() => {
                expandRatio.value = withTiming(0, {duration: 250}, finished => {
                  if (finished) {
                    if (onCloseComplete) runOnJS(onCloseComplete)();
                  }
                });
                backdropOpacity.value = withTiming(0, {duration: 250});
              }}
              style={[styles.modalBackdrop, backdropStyle]}
            />
            <Animated.View style={[styles.modalContent, contentStyle]}>
              <GestureDetector gesture={gestureHandler}>
                <View style={styles.modalHeader}>
                  <View style={styles.modalHeaderHandle} />
                  <ThemedText style={styles.modalHeaderText}>
                    {title}
                  </ThemedText>
                </View>
              </GestureDetector>
              <Animated.View
                ref={innerContentRef}
                style={[
                  styles.modalContentInner,
                  {marginBottom: HEADER_HEIGHT + safeBottom},
                ]}
              >
                <ScrollView
                  ref={contentWrapperRef}
                  contentContainerStyle={{}}
                  onContentSizeChange={(contentWidth, contentHeight) => {
                    modalContentHeight.value = contentHeight;
                  }}
                >
                  {children}
                </ScrollView>
              </Animated.View>
            </Animated.View>
          </View>
        </GestureHandlerRootView>
      </Modal>
    );
  }
);
DragableModal.displayName = "DragableModal";
