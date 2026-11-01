import React, { useState, useEffect } from "react";
import {
  View,
  Pressable,
  Image,
  StyleSheet,
  ScrollView,
  Text,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import StyledText from "../components/common/StyledText";
import StyledButton from "../components/common/StyledButton";
import { COLORS, FONT_SIZES } from "../styles";
import { getUser, saveTransfer, updateUserBalance } from "../storage";
import { limpiarRut } from "../utils/utils";
import Separator from "../components/common/Separator";

export default function RealizedScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { fullname, rut, bank, accountType, accountNumber, amount } =
    route.params || {};

  const checkImg = require("../../assets/images/realized_view/icons/check.png");
  const shareImg = require("../../assets/images/realized_view/icons/share.png");

  const backgroundImg = require("../../assets/images/realized_view/backgrounds/cut.png");
  const backgroundSeal = require("../../assets/images/realized_view/icons/seal.png");

  const [balance, setBalance] = useState(0);
  const [userRut, setUserRut] = useState(0);
  const [userName, setUserName] = useState(0);

  useEffect(() => {
    async function fetchUser() {
      const user = await getUser();
      if (user) {
        setBalance(user.balance || 0);
        setUserRut(user.rut || "0000");
        setUserName(user.name || "");
      }
    }
    fetchUser();
  }, []);

  function toTitleCase(str) {
    return str
      .toLowerCase()
      .split(" ")
      .filter((word) => word.trim() !== "") // evita espacios dobles
      .map((word) => word[0].toUpperCase() + word.slice(1))
      .join(" ");
  }

  function formatCLP(value) {
    const number = parseInt(value.toString().replace(/\D/g, ""), 10);
    if (isNaN(number)) return "0";
    return number.toLocaleString("es-CL");
  }

  function insertHyphenBeforeLastChar(str) {
    const safeStr = String(str || "");
    if (safeStr.length < 2) return safeStr;
    return safeStr.slice(0, -1) + "-" + safeStr.slice(-1);
  }

  function removeLastTwoWords(str) {
    const safeStr = String(str || "").trim();
    const words = safeStr.split(/\s+/);
    if (words.length <= 2) return "";
    return words.slice(0, -2).join(" ");
  }

  function getCurrentDateFormatted() {
    const today = new Date();
    const day = String(today.getDate()).padStart(2, "0");
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const year = today.getFullYear();
    return `${day}/${month}/${year}`;
  }

  function getCurrentTimeFormatted() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
  }

  function getFormattedISODate() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  }

  function generateRandomNumber() {
    return Math.floor(1000000 + Math.random() * 9000000).toString();
  }

  const handleContinue = async () => {
    const newBalance = balance - amount;

    await saveTransfer({
      id: 0,
      name: "Tef A " + toTitleCase(fullname),
      amount: amount,
      date: getFormattedISODate(),
      deposit: false,
      t_number: generateRandomNumber(),
    });

    await updateUserBalance(newBalance);
    navigation.navigate("Main");
  };

  return (
    <View style={styles.container}>
      <View style={styles.topLine} />

      <ScrollView
        style={{
          paddingVertical: 0,
          paddingHorizontal: 40,
          paddingTop: 18,
          marginBottom: -200,
        }}
      >
        <Image
          source={backgroundImg}
          style={styles.backgroundBottom}
          resizeMode="contain"
        />
        <View style={styles.backgroundContainer}>
          <Image
            source={backgroundSeal}
            style={styles.backgroundSpecific}
            resizeMode="contain"
          />
          <Image source={checkImg} style={styles.check}></Image>
        </View>

        <StyledText
          color="primary"
          font="number-bold"
          size="menu"
          style={styles.title}
        >
          Comprobante de Transferencia
        </StyledText>

        <View style={styles.detailContainer}>
          <StyledText
            color="primary"
            font="number-extrabold"
            size="medium2"
            style={styles.atribute}
          >
            Monto
          </StyledText>
          <StyledText
            color="primary"
            font="number-extrabold"
            size="medium2"
            style={styles.detail}
          >
            $ {formatCLP(amount)}
          </StyledText>
        </View>
        <View style={styles.detailContainer}>
          <StyledText
            color="primary"
            font="number-extrabold"
            size="medium2"
            style={[styles.atribute, { marginTop: 3 }]}
          >
            Destinatario
          </StyledText>
        </View>

        <View style={styles.detailContainer}>
          <StyledText
            color="primary"
            font="number-regular"
            size="medium"
            style={styles.atribute}
          >
            Nombre
          </StyledText>
          <StyledText
            color="primary"
            font="number-extrabold"
            size="medium"
            style={[styles.detail, { flexShrink: 1 }]}
          >
            {toTitleCase(fullname)}
          </StyledText>
        </View>

        <View style={styles.detailContainer}>
          <StyledText
            color="primary"
            font="number-regular"
            size="medium"
            style={styles.atribute}
          >
            RUT
          </StyledText>
          <StyledText
            color="primary"
            font="number-extrabold"
            size="medium"
            style={styles.detail}
          >
            {rut}
          </StyledText>
        </View>
        <View style={styles.detailContainer}>
          <StyledText
            color="primary"
            font="number-regular"
            size="medium"
            style={styles.atribute}
          >
            Banco
          </StyledText>
          <StyledText
            color="primary"
            font="number-extrabold"
            size="medium"
            style={styles.detail}
          >
            {bank}
          </StyledText>
        </View>
        <View style={styles.detailContainer}>
          <StyledText
            color="primary"
            font="number-regular"
            size="medium"
            style={styles.atribute}
          >
            Cuenta
          </StyledText>
          <View style={styles.detail}>
            <StyledText color="primary" font="number-extrabold" size="medium">
              {accountType}
            </StyledText>
            <StyledText color="primary" font="number-extrabold" size="medium">
              {limpiarRut(accountNumber.toString())}
            </StyledText>
          </View>
        </View>

        <View style={styles.detailContainer}>
          <StyledText
            color="primary"
            font="bold"
            size="medium"
            style={[styles.atribute, { marginTop: 3 }]}
          >
            Cuenta de origen
          </StyledText>
        </View>

        <View style={styles.detailContainer}>
          <StyledText
            color="primary"
            font="number-regular"
            size="medium"
            style={styles.atribute}
          >
            Cuenta
          </StyledText>
          <View style={styles.detail}>
            <StyledText color="primary" font="number-extrabold" size="medium">
              CuentaRUT
            </StyledText>
            <StyledText color="primary" font="number-extrabold" size="medium">
              000208456931
            </StyledText>
          </View>
        </View>
        <Separator />

        <View style={{ marginTop: 10 }}>
          <View style={styles.compactRow}>
            <StyledText
              color="primary"
              font="number-regular"
              size="medium"
              style={styles.atribute}
            >
              Fecha y hora
            </StyledText>

            <StyledText
              color="primary"
              font="number-extrabold"
              size="medium"
              style={styles.detailCompact}
            >
              {getCurrentDateFormatted()}
            </StyledText>
          </View>

          <View style={styles.compactRow2}>
            <StyledText style={styles.atribute}></StyledText>

            <StyledText
              color="primary"
              font="number-extrabold"
              size="medium"
              style={styles.detailCompact}
            >
              {getCurrentTimeFormatted()}
            </StyledText>
          </View>

          <View style={styles.compactRow3}>
            <StyledText
              color="primary"
              font="number-regular"
              size="medium"
              style={styles.atribute}
            >
              N° de operación
            </StyledText>

            <StyledText
              color="primary"
              font="number-extrabold"
              size="medium"
              style={styles.detailCompact}
            >
              {generateRandomNumber()}
            </StyledText>
          </View>
        </View>
        <StyledButton
          title="Compartir comprobante"
          enabled
          source={shareImg}
          style={{ marginTop: 84 }}
        />
        <View style={styles.btnOther}>
          <StyledText color="blue" font="number-bold" size="medium">
            Realizar otra transferencia
          </StyledText>
        </View>
        <Pressable
          style={{ marginTop: 24, alignItems: "center" }}
          onPress={handleContinue}
        >
          <Text style={styles.btnBack}>Ir al inicio</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    backgroundColor: "#fff",
  },
  detailContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: 9,
  },
  check: {
    width: 50,
    height: 50,
  },
  title: {
    justifyContent: "center",
    textAlign: "center",
    marginTop: 70,
    marginBottom: 24,
  },
  atribute: {
    width: 140,
  },
  atribute2: {
    width: 140,
    gap: 6,
  },
  detail: {
    flex: 1,
    paddingLeft: 35,
    flexWrap: "wrap",
  },
  shareContainer: {
    flexDirection: "row",
    justifyContent: "center",
    textAlign: "center",
    marginTop: 36,
    marginBottom: 26,
  },
  share: {
    width: 30,
    height: 30,
  },
  backgroundContainer: {
    position: "absolute",
    width: "100%",
    height: "100%",
    alignItems: "center",
  },
  backgroundBottom: {
    position: "absolute",
    left: -48,
    top: "35%",
    width: "150%",
    zIndex: -1,
  },
  backgroundSpecific: {
    position: "absolute",
    top: "62.9%",
    left: "86%",
    width: 52,
    height: 52,
  },
  fixedBackgroundBottom: {
    position: "absolute",
    bottom: 0,
    left: 0,
    width: "100%",
    height: 140,
    zIndex: 999,
  },
  topLine: {
    height: 1.2,
    backgroundColor: COLORS.orange,
  },
  btnBack: {
    fontSize: FONT_SIZES.title,
    fontWeight: 900,
    fontFamily: "number-bold",
    color: COLORS.blue,
    textDecorationLine: "underline",
  },
  btnOther: {
    borderColor: COLORS.blue,
    borderWidth: 2,
    borderRadius: 30,
    alignItems: "center",
    alignSelf: "center",
    textAlign: "center",
    justifyContent: "center",
    marginTop: 16,
    paddingHorizontal: 2,
    paddingVertical: 8,
    width: "100%",
  },
  compactRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: 0,
  },

  compactRow2: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: 2,
  },

  compactRow3: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: 2,
    marginBottom: -6,
  },

  detailCompact: {
    flex: 1,
    paddingLeft: 35,
    flexWrap: "wrap",
    lineHeight: 18,
  },
});
