import { View, StyleSheet, Image } from "react-native";
import { useEffect, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import StyledText from "../../components/common/StyledText";

export default function InitScreen() {
  const [showInicializando, setShowInicializando] = useState(false);
  const [showVersion, setShowVersion] = useState(true);
  const navigation = useNavigation();

  useEffect(() => {
    const showTextTimer = setTimeout(() => {
      setShowInicializando(true);
    }, 5000);

    const hideTextTimer = setTimeout(() => {
      setShowInicializando(false);
      setShowVersion(false);
    }, 8000);

    const redirectTimer = setTimeout(() => {
      navigation.replace("Login");
    }, 9000);

    return () => {
      clearTimeout(showTextTimer);
      clearTimeout(hideTextTimer);
      clearTimeout(redirectTimer);
    };
  }, []);

  return (
    <View style={styles.container}>
      <Image
        style={styles.centerImage}
        resizeMode="contain"
        source={require("../../../assets/banco-estado-logo.png")}
      />

      <View style={styles.bottomContainer}>
        <View style={styles.textContainer}>
          {/* Este texto siempre ocupa espacio, pero cambia la opacidad */}
          <StyledText
            color="white"
            font="semibold"
            style={{ opacity: showInicializando ? 1 : 0 }}
          >
            Inicializando
          </StyledText>

          {/* Este también puede ocultarse con opacidad si lo deseas */}
          <StyledText
            color="white"
            size="subtitle"
            font="number-semibold"
            style={{ opacity: showVersion ? 1 : 0 }}
          >
            7.10.3.51957
          </StyledText>
        </View>

        <Image
          style={styles.bottomRightImage}
          source={require("../../../assets/images/login_view/backgrounds/logo-pato.png")}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FF6E00",
    justifyContent: "center",
    alignItems: "center",
  },
  centerImage: {
    width: 170,
    height: 45,
    marginBottom: 20,
  },
  bottomContainer: {
    position: "absolute",
    bottom: 30,
    width: "100%",
    alignItems: "center",
  },
  textContainer: {
    marginTop: -70,
    alignItems: "center",
    gap: 20,
  },
  bottomRightImage: {
    resizeMode: "contain",
    position: "absolute",
    bottom: -10,
    right: 8,
    width: 170,
    height: 200,
  },
});
