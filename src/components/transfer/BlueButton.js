import React, { useEffect, useRef } from "react";
import { StyleSheet, Pressable, Text, Animated } from "react-native";
import { COLORS } from "../../styles";
import { FONT_SIZES } from "../../styles";

const BlueButton = ({ title, state, onPress, style }) => {
  const enabled = state === "enabled=true";
  const animatedValue = useRef(new Animated.Value(enabled ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: enabled ? 1 : 0,
      duration: 150, // tiempo de transición en ms
      useNativeDriver: false, // necesario para colores
    }).start();
  }, [enabled]);

  const backgroundColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [COLORS.white, "#D8DCF0"], // disabled → enabled
  });

  if (state === "hidden")
    return (
      <Pressable style={[styles.button, styles.hidden, style]}>
        <Text style={[styles.fontEnabled, styles.hidden]}>{title}</Text>
      </Pressable>
    );

  return (
    <Pressable onPress={onPress} style={style}>
      <Animated.View style={[styles.button, { backgroundColor }]}>
        <Text style={[styles.fontEnabled, !enabled && styles.fontDisabled]}>
          {title}
        </Text>
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#D8DCF0",
    alignItems: "center",
    paddingVertical: FONT_SIZES.medium/2.3,
    paddingHorizontal: FONT_SIZES.medium*1.2,
    maxWidth: 90,
    borderRadius: 8,
    borderColor: COLORS.blue,
    borderWidth: 1,
  },
  disabled: {
    backgroundColor: COLORS.white,
  },
  fontEnabled: {
    fontSize: FONT_SIZES.normal,
    fontFamily: "number-medium",
    color: COLORS.blue,
  },
  fontDisabled: {
    fontSize: FONT_SIZES.normal,
    fontFamily: "number-medium",
    color: COLORS.blue,
  },
  hidden: {
    borderColor: COLORS.gray2,
    backgroundColor: COLORS.gray,
    color: COLORS.gray2,
  },
});

export default BlueButton;
