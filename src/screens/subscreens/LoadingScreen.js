import React, { useEffect, useRef } from "react";
import { View, StyleSheet, Image, Animated, Easing } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { COLORS } from "../../styles";
import { useNavigation, useRoute } from "@react-navigation/native";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export default function LoadingScreen() {
  const navigation = useNavigation();
  const route = useRoute();

  const rotateAnim = useRef(new Animated.Value(0)).current;
  const animation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const startRotation = () => {
      rotateAnim.setValue(0);
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 1500,
        easing: Easing.linear,
        useNativeDriver: true,
      }).start(() => startRotation());
    };

    startRotation();

    Animated.loop(
      Animated.timing(animation, {
        toValue: 1,
        duration: 2200,
        easing: Easing.linear,
        useNativeDriver: false,
      })
    ).start();
    
    const delay = route.params?.delay || 1200;

    // ⏱️ Simular carga con retraso y navegar
    const timeout = setTimeout(() => {
      navigation.replace(
        route.params.nextScreen,
        route.params.nextParams || {}
      );
    }, delay);

    return () => clearTimeout(timeout);
  }, []);

  const rotation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const dashOffset = animation.interpolate({
    inputRange: [0, 0.6, 0.6, 1],
    outputRange: [0, -250, 250, 0],
    extrapolate: "clamp",
  });

  const strokeColor = animation.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [COLORS.orange, COLORS.red, COLORS.orange],
  });

  return (
    <View style={styles.container}>
      <View style={styles.spinnerContainer}>
        <Image
          source={require("../../../assets/images/loadings_view/icons/circle.png")}
          style={styles.image}
        />

        <Animated.View
          style={[styles.spinner, { transform: [{ rotate: rotation }] }]}
        >
          <Svg width={100} height={100} viewBox="0 0 100 100">
            <AnimatedCircle
              cx="50"
              cy="50"
              r="40"
              stroke={strokeColor}
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
              strokeDasharray="250,300"
              strokeDashoffset={dashOffset}
            />
          </Svg>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background || "#ffffff",
    justifyContent: "center",
    alignItems: "center",
  },
  spinnerContainer: {
    width: 60,
    height: 60,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    position: "absolute",
    width: 38,
    height: 38,
    zIndex: 2,
  },
  spinner: {
    position: "absolute",
    width: 60,
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1,
  },
});
