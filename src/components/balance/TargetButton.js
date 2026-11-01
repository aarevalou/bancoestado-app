import React, { useRef, useEffect } from "react";
import { StyleSheet, Pressable, Animated } from "react-native";
import { COLORS, FONT_SIZES } from "../../styles";

const TargetButton = ({ title, pass = false, active = false, onPress }) => {
  const animation = useRef(new Animated.Value(active ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(animation, {
      toValue: active ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [active]);

  const interpolateBackground = animation.interpolate({
    inputRange: [0, 1],
    outputRange: pass ? [COLORS.white, "#EAF9F5"] : [COLORS.white, "#FDECE4"],
  });

  const interpolateBorder = animation.interpolate({
    inputRange: [0, 1],
    outputRange: pass ? [COLORS.gray3, "#00CD91"] : [COLORS.gray3, "#FF5300"],
  });

  const interpolateColor = animation.interpolate({
    inputRange: [0, 1],
    outputRange: pass ? ["#868B98", "#00CD91"] : ["#868B98", "#FF5300"],
  });

  return (
    <Pressable onPress={onPress}>
      <Animated.View
        style={[
          styles.button,
          {
            backgroundColor: interpolateBackground,
            borderColor: interpolateBorder,
          },
        ]}
      >
        <Animated.Text
          style={[
            styles.text,
            {
              color: interpolateColor,
            },
          ]}
        >
          {title}
        </Animated.Text>
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    borderWidth: 1,
    borderRadius: 100,
    paddingVertical: 5,
    alignItems: "center",
    width: 64,
  },
  text: {
    fontFamily: "bold",
    transform: [{ translateY: -1 }],
    fontSize: FONT_SIZES.tiny,
  },
});

export default TargetButton;
