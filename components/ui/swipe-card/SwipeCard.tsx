import {Dimensions, StyleSheet, Text, View} from "react-native";
import {Gesture, GestureDetector} from "react-native-gesture-handler";
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

const VIEW_WIDTH = Dimensions.get("window").width;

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
});

export function SwipeCard() {
  const cardPosition = useSharedValue(0);
  const startPosition = useSharedValue(0);
  const scrollIndex = useSharedValue(0);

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

  const backgroundAnimationStyle = useAnimatedStyle(() => {
    console.log(
      "cardPosition.value",
      Math.abs(cardPosition.value),
      VIEW_WIDTH * (items.length - 1)
    );
    return {
      backgroundColor: interpolateColor(
        Math.abs(cardPosition.value),
        [0, VIEW_WIDTH * 4],
        ["red", "blue", "green", "yellow", "purple"],
        "RGB"
      ),
    };
  });

  const swipeCardGesture = Gesture.Pan()
    .onStart(event => {
      startPosition.value = cardPosition.value;
    })
    .onUpdate(event => {
      "worklet";

      cardPosition.value =
        event.translationX + scrollIndex.value * VIEW_WIDTH * -1;
    })
    .onEnd(event => {
      const direction = event.translationX > 0 ? -1 : 1;
      let currIndex = scrollIndex.value;

      if (Math.abs(event.translationX) > VIEW_WIDTH / 3) {
        currIndex += direction;
        if (currIndex < 0) {
          currIndex = 0;
        }
        if (currIndex > items.length - 1) {
          currIndex = items.length - 1;
        }
        scrollIndex.value = currIndex;
      }
      cardPosition.value = scrollIndex.value * VIEW_WIDTH * -1;
    });

  const gestureHandler = Gesture.Simultaneous(swipeCardGesture);

  return (
    <View>
      <GestureDetector gesture={gestureHandler}>
        <Animated.View style={[styles.viewContainer, backgroundAnimationStyle]}>
          <Text>SwipeCard</Text>
          <Animated.View
            style={[styles.scrollWrapper, swipeCardAnimationStyle]}
          >
            {items.map(item => (
              <View
                key={item.id}
                style={[styles.container, {backgroundColor: item.color}]}
              >
                <Text>{item.title}</Text>
              </View>
            ))}
          </Animated.View>
        </Animated.View>
      </GestureDetector>
    </View>
  );
}
