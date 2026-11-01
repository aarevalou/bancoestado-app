import React from "react";
import {
  View,
  StyleSheet,
  Pressable,
  Image,
  Linking,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import StyledText from "../../components/common/StyledText";
import { COLORS } from "../../styles";

export default function EmergencyScreen() {
  const navigation = useNavigation();

  const handleCall = async () => {
    const phoneNumber = "800802020"; // sin espacios

    const url = `tel:${phoneNumber}`;

    const supported = await Linking.canOpenURL(url);

    if (supported) {
      Linking.openURL(url);
    } else {
      Alert.alert("Error", "No se pudo abrir la app de teléfono.");
    }
  };

  const handleHelp = async () => {
    const url =
      "https://www.bancoestado.cl/content/bancoestado-public/cl/es/home/home/centro-de-ayuda.html#/";

    const supported = await Linking.canOpenURL(url);

    if (supported) {
      Linking.openURL(url);
    } else {
      Alert.alert("Error", "No se pudo abrir el navegador.");
    }
  };

  return (
    <View style={styles.container}>
      {/* BACK */}
      <Pressable style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Image
          source={require("../../../assets/images/login_view/icons/back-arrow-2.png")}
          style={styles.backIcon}
        />
      </Pressable>

      {/* ICON TOP */}
      <View style={styles.iconContainer}>
        <Image
          source={require("../../../assets/images/login_view/icons/alert.png")}
          style={styles.alertIcon}
        />
      </View>

      {/* TITLE */}
      <StyledText
        color="primary"
        font="number-extrabold"
        size="big"
        style={styles.title}
      >
        Emergencias y ayuda
      </StyledText>

      {/* CARD 1 */}
      <View style={styles.card}>
        <StyledText
          color="primary"
          font="number-regular"
          size="title"
          style={styles.cardText}
        >
          Emergencias por hurto, robo o fraude y para bloquear tus productos
          llama al:
        </StyledText>

        <Pressable style={styles.btnPhone} onPress={handleCall}>
          <Image
            source={require("../../../assets/images/login_view/icons/phone.png")}
            style={styles.phoneIcon}
          />
          <StyledText color="white" font="number-extrabold" size="medium2">
            800 80 20 20
          </StyledText>
        </Pressable>
      </View>

      {/* CARD 2 */}
      <View style={styles.card}>
        <StyledText
          color="primary"
          font="number-regular"
          size="title"
          style={styles.cardText}
        >
          Para consultas generales puedes llamar al 600 200 7000 o también
          puedes visitar nuestro Centro de Ayuda
        </StyledText>

        <Pressable style={styles.btnHelp} onPress={handleHelp}>
          <StyledText color="white" font="number-bold" size="medium2">
            Ir al Centro de Ayuda
          </StyledText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 60,
    paddingHorizontal: 20,
  },

  backBtn: {
    position: "absolute",
    top: 45,
    left: 20,
    zIndex: 99,
  },

  backIcon: {
    width: 21,
    height: 21,
  },

  iconContainer: {
    alignItems: "center",
    marginTop: 30,
  },

  alertIcon: {
    width: 72,
    height: 72,
    alignItems: "center",
    justifyContent: "center",
  },

  title: {
    textAlign: "center",
    marginTop: 18,
    marginBottom: 30,
  },

  card: {
    width: "100%",
    backgroundColor: "#F5F6F8",
    borderRadius: 12,
    paddingVertical: 22,
    paddingHorizontal: 18,
    marginBottom: 14,
  },

  cardText: {
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 18,
  },

  btnPhone: {
    backgroundColor: COLORS.blue,
    borderRadius: 15,
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  phoneIcon: {
    width: 17,
    height: 17,
    marginRight: -4,
  },

  btnHelp: {
    backgroundColor: COLORS.blue,
    borderRadius: 100,
    paddingVertical: 8,
    paddingHorizontal: 10,
    alignSelf: "center",
    width: "65%",
    alignItems: "center",
  },
});
