import {circleItemAt} from "@/utils/angle";
import {BottomTabBarButtonProps} from "@react-navigation/bottom-tabs";
import {useEffect, useState} from "react";
import {StyleSheet, View} from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";
import {HapticTab} from "../HapticTab";

type ExpendableTabsScreenProps = BottomTabBarButtonProps & {
  children: React.ReactNode[];
  radius: number;
  center: {x: number; y: number};
};

export function ExpendableTabsScreen(props: ExpendableTabsScreenProps) {
  const [isOpen, setIsOpen] = useState(false);

  const baseTranslateY = useSharedValue<number>(0);
  const baseScaleY = useSharedValue<number>(0);

  const handlePress = () => {
    setIsOpen(current => !current);
    console.log("onPress", isOpen);
    baseTranslateY.value = isOpen ? 25 : -50;
    baseScaleY.value = isOpen ? 0 : 1;
  };

  return (
    <View style={{justifyContent: "center", alignItems: "center"}}>
      <HapticTab
        style={styles.container}
        onPress={() => {
          handlePress();
        }}
      >
        {/* <View
        style={{
          borderWidth: 5,
          borderRadius: 100,
          position: "absolute",
          opacity: 0.5,
          top: props.center.y,
          left: props.center.x,
          transform: [{translateX: -props.radius}, {translateY: -props.radius}],
          width: props.radius * 2,
          height: props.radius * 2,
          backgroundColor: "yellow",
        }}
      /> */}
        {props.children.map((child, index) => {
          return (
            <ExpendableTabsScreenItem
              index={index}
              count={props.children.length}
              isOpen={isOpen}
              center={props.center}
              radius={props.radius}
              key={index}
            >
              {child}
            </ExpendableTabsScreenItem>
          );
        })}
      </HapticTab>
    </View>
  );
}

type ExpendableTabsScreenItemProps = {
  children: React.ReactNode;
  index: number;
  count: number;
  isOpen: boolean;
  center: {x: number; y: number};
  radius: number;
};
const ExpendableTabsScreenItem = (props: ExpendableTabsScreenItemProps) => {
  const {children, center, radius, index, count, isOpen} = props;

  const baseTranslateY = useSharedValue<number>(0);
  const baseTranslateX = useSharedValue<number>(0);
  const baseScaleY = useSharedValue<number>(1);

  const position = circleItemAt(index, {
    center,
    radius,
    count,
    startAngle: -135,
    span: 90,
  });

  useEffect(() => {
    if (isOpen) {
      baseTranslateY.value =
        (position?.y ?? 0) - radius / 2 + props.center.y / 2;
      baseTranslateX.value =
        (position?.x ?? 0) - radius / 2 + props.center.x / 2;
      baseScaleY.value = 1;
    } else {
      baseTranslateY.value = 0;
      baseTranslateX.value = 0;
      baseScaleY.value = 0;
    }
  }, [position, isOpen]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: withDelay(
            index * 30,
            withTiming(baseTranslateY.value, {
              duration: 300,
              easing: Easing.bezier(0.25, 0.1, 0.25, 1.0),
            })
          ),
        },
        {
          translateX: withDelay(
            index * 30,
            withTiming(baseTranslateX.value, {
              duration: 300,
              easing: Easing.bezier(0.25, 0.1, 0.25, 1.0),
            })
          ),
        },
        {
          scale: withDelay(
            index * 30,
            withTiming(baseScaleY.value, {
              duration: 300,
              easing: Easing.bezier(0.25, 0.1, 0.25, 1.0),
            })
          ),
        },
      ],
    };
  });

  return (
    <Animated.View style={[styles.base, animatedStyle]}>
      {children}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    zIndex: 100,
    position: "relative",

    borderRadius: 100,
    backgroundColor: "blue",
    width: 60,
    height: 60,
  },
  base: {
    zIndex: 1,
    position: "absolute",
    borderRadius: 100,
    backgroundColor: "blue",
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
    width: 50,
    height: 50,
    transform: [{translateY: 0}, {translateX: 0}],
  },
  other: {
    position: "absolute",
    top: 0,
    left: 0,
    flex: 1,
  },
});
