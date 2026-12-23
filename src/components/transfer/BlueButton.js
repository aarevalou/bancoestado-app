import React, { useEffect, useRef } from "react";
import { StyleSheet, Pressable, Text, Animated } from "react-native";
import { COLORS, FONT_SIZES } from "../../styles";

const BlueButton = ({ title, state, onPress, style }) => {
  const enabled = state === "enabled=true";
  const animatedValue = useRef(new Animated.Value(enabled ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: enabled ? 1 : 0,
      duration: 150,
      useNativeDriver: false,
    }).start();
  }, [enabled]);

  const backgroundColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [COLORS.white, "#D8DCF0"],
  });

  if (state === "hidden") {
    return (
      <Pressable style={[styles.wrapper, style]} disabled>
        <Pressable style={[styles.button, styles.hidden]} disabled>
          <Text
            style={[styles.font, styles.hiddenText]}
            numberOfLines={1}
            allowFontScaling={false}
          >
            {title}
          </Text>
        </Pressable>
      </Pressable>
    );
  }

  return (
    <Pressable style={[styles.wrapper, style]} onPress={onPress}>
      <Animated.View style={[styles.button, { backgroundColor }]}>
        <Text style={styles.font} numberOfLines={1} allowFontScaling={false}>
          {title}
        </Text>
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    alignItems: "center",
    justifyContent: "center",
  },
  button: {
    minWidth: 82,
    minHeight: 38,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    paddingVertical: FONT_SIZES.medium / 1.8,
    paddingHorizontal: FONT_SIZES.medium * 1.2,
    borderRadius: 8,
    borderColor: COLORS.blue,
    borderWidth: 1,
  },
  font: {
    flexShrink: 0,
    textAlign: "center",
    fontSize: FONT_SIZES.normal,
    fontFamily: "number-medium",
    color: COLORS.blue,
  },
  hidden: {
    borderColor: COLORS.gray2,
    backgroundColor: COLORS.gray,
  },
  hiddenText: {
    color: COLORS.gray2,
  },
});

export default BlueButton;
