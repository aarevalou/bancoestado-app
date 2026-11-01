import { View, StyleSheet, Pressable, Image } from "react-native";
import StyledText from "../../components/common/StyledText";
import { useNavigation } from "@react-navigation/native";
import { MaterialIcons } from "@expo/vector-icons";
import { COLORS } from "../../styles";

export default function BiometricScreen() {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
        <MaterialIcons name="arrow-back" size={24} color={COLORS.primary} />
      </Pressable>

      <View style={styles.topSection}>
        <Image
          style={styles.img}
          source={require("../../../assets/images/help_view/backgrounds/biometric.png")}
        />
        <StyledText size="menu" font="bold">
          Registra tu Biometría Facial
        </StyledText>
        <StyledText size="medium" font="regular" style={styles.description}>
          Por tu seguridad para realizar esta operación, deberás tener
          registrado tu rostro a través de Biometría Facial
        </StyledText>
      </View>
      <Pressable style={styles.button}>
        <StyledText color="white" size="medium" font="semibold">
          Registrar Biometría Facial
        </StyledText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: "#fff",
    justifyContent: "space-between",
    alignItems: "center",
  },
  backButton: {
    position: "absolute",
    top: 25,
    left: 25,
    zIndex: 1,
  },
  topSection: {
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
  img: {
    height: 140,
    width: 120,
    marginTop: 100,
    marginBottom: 50,
  },
  description: {
    lineHeight: 24,
    marginTop: 50,
    textAlign: "center",
  },
  button: {
    backgroundColor: COLORS.blue,
    paddingVertical: 10,
    borderRadius: 100,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    marginBottom: 20, // Ajusta el espacio del botón desde el borde inferior
  },
});
