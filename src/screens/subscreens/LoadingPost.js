import React, { useEffect, useRef } from "react";
import {
  View,
  ActivityIndicator,
  StyleSheet,
  Image,
  Animated,
  Easing,
} from "react-native";
import Svg, { Circle } from "react-native-svg";
import { COLORS } from "../../styles";
import { useNavigation, useRoute } from "@react-navigation/native";
import { getApiUrl } from "../../storage";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export default function LoadingPost() {
  const navigation = useNavigation();
  const route = useRoute();

  const { rut } = route.params; // ← viene desde pantalla anterior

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
      }),
    ).start();

    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const apiUrl = await getApiUrl();
      if (!apiUrl) throw new Error("API URL no configurada");

      const response = await fetch(`${apiUrl}/procesar`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rut }),
      });

      const result = await response.json();

      // Verificamos que el status sea OK y que exista result.data
      if (result.status === "ok" && result.data) {
        const data = result.data;

        const accountKeywords = [
          "CuentaRUT",
          "Cuenta Corriente",
          "Cuenta Ahorro",
          "Cuenta Vista",
        ];

        // Usamos encadenamiento opcional ?. por si data.cuenta es null
        const detectedType =
          accountKeywords.find((type) => data.cuenta?.includes(type)) || "";

        const isCuentaRut = detectedType === "CuentaRUT";
        const cleanAccountNumber =
          isCuentaRut && data.cuenta
            ? data.cuenta.replace(/\D/g, "")
            : data.cuenta || "";

        navigation.replace("TransferForm", {
          fullname: data.nombre || "Nombre no disponible",
          rut: data.rut || "",
          bank: data.banco || "BancoEstado",
          accountType: detectedType,
          accountNumber: cleanAccountNumber,
        });
      } else {
        console.log("Error backend o data vacía:", result.message);
        // Opcional: podrías volver atrás si falla
        // navigation.goBack();
      }
    } catch (error) {
      console.log("Error request:", error);
    }
  };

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
