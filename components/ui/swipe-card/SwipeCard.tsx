import {
  Dimensions,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from "react-native";
import {Gesture, GestureDetector} from "react-native-gesture-handler";
import Animated, {
  Extrapolation,
  interpolate,
  SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

const VIEW_WIDTH = Dimensions.get("window").width;
const TRANSITION_THRESHOLD = VIEW_WIDTH * 0.3;

const items = [
  {
    id: 1,
    title: "Item 1",
    content: "Content 1",
    color: "#aaee55",
  },
  {
    id: 2,
    title: "Item 2",
    content: "Content 2",
    color: "#5fe3da",
  },
  {
    id: 3,
    title: "Item 3",
    content: "Content 3",
    color: "#e025dd",
  },
  {
    id: 4,
    title: "Item 4",
    content: "Content 4",
    color: "#ce025d",
  },
  {
    id: 5,
    title: "Item 5",
    content: "Content 5",
    color: "#abcdef",
  },
];

const styles = StyleSheet.create({
  viewContainer: {
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
    flexGrow: 1,
    flexShrink: 0,
    width: VIEW_WIDTH,
    borderWidth: 3,
    borderColor: "red",
  },
  scrollWrapper: {
    position: "absolute",
    left: 0,
    top: 0,
    flexDirection: "row",
    width: VIEW_WIDTH * items.length,
    height: 200,
  },
  container: {
    width: VIEW_WIDTH,
    height: 200,
    backgroundColor: "red",
  },
  backgroundContainer: {
    flexGrow: 1,
    flexShrink: 0,
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: VIEW_WIDTH,
    height: "100%",
  },
});

export function SwipeCard() {
  const cardPosition = useSharedValue(0);

  const scrollIndex = useSharedValue(0);
  const scrollProgress = useSharedValue(0);
  const lastScrollIndex = useSharedValue(0);

  const swipeCardAnimationStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateX: withSpring(cardPosition.value, {
            stiffness: 200,
            damping: 50,
          }),
        },
      ],
    };
  });

  const swipeCardGesture = Gesture.Pan()
    .onStart(event => {
      lastScrollIndex.value = scrollIndex.value;
      console.log("lastScrollIndex", lastScrollIndex.value);
    })
    .onUpdate(event => {
      "worklet";

      scrollProgress.value = event.translationX / VIEW_WIDTH;

      scrollIndex.value = lastScrollIndex.value + scrollProgress.value;
      console.log("scrollProgress ", scrollProgress.value);
      console.log("scrollOffset", scrollIndex.value);
    })
    .onEnd(event => {
      const direction = scrollProgress.value > 0 ? 1 : -1;
      if (Math.abs(scrollProgress.value) > 0.3) {
        scrollIndex.value = Math.round(lastScrollIndex.value + direction);
        console.log("scrollProgress ", scrollProgress.value);
        console.log("scrollOffset", scrollIndex.value);
      } else {
        scrollIndex.value = Math.round(lastScrollIndex.value);
      }
    });

  const gestureHandler = Gesture.Simultaneous(swipeCardGesture);

  return (
    <GestureDetector gesture={gestureHandler}>
      <View style={styles.viewContainer}>
        <Text>{scrollIndex.value}</Text>
        {/* <Animated.View style={[styles.scrollWrapper, swipeCardAnimationStyle]}>
          {items.map(item => (
            <View
              key={item.id}
              style={[styles.container, {backgroundColor: item.color}]}
            >
              <Text>{item.title}</Text>
            </View>
          ))}
        </Animated.View> */}
        {items.reverse().map((item, index) => (
          <SwipeBackgroundItem
            key={item.id}
            style={styles.backgroundContainer}
            color={item.color}
            scrollIndex={scrollIndex}
            index={item.id}
          />
        ))}
      </View>
    </GestureDetector>
  );
}

const SwipeBackgroundStyles = StyleSheet.create({
  container: {
    flexGrow: 1,
    flexShrink: 0,
    overflow: "hidden",
    width: "100%",
  },
  content: {
    flexGrow: 1,
    flexShrink: 0,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
  label: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
  },
});

const SwipeBackgroundItem = (props: {
  color: string;
  index: number;
  scrollIndex: SharedValue<number>;

  style: StyleProp<ViewStyle>;
}) => {
  const animatedStyle = useAnimatedStyle(() => {
    const translateX = interpolate(
      props.scrollIndex.value,
      [props.index - 1, props.index, props.index + 1],
      [-0, 0, VIEW_WIDTH],
      Extrapolation.CLAMP
    );
    console.log("translateX", translateX, props.scrollIndex.value, props.index);
    return {
      transform: [{translateX: withSpring(translateX)}],
    };
  });
  return (
    <View style={[props.style, SwipeBackgroundStyles.container]}>
      <Animated.View
        style={[
          SwipeBackgroundStyles.content,
          {backgroundColor: props.color},
          animatedStyle,
        ]}
      >
        <Text style={SwipeBackgroundStyles.label}>
          SwipeBackgroundItem {props.index}/{props.scrollIndex.value}
        </Text>
      </Animated.View>
    </View>
  );
};
