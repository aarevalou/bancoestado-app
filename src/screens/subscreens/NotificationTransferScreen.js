import React, { useEffect, useState } from "react";
import { View, StyleSheet, Image, Pressable, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import StyledText from "../../components/common/StyledText";
import { COLORS } from "../../styles";
import TitleMenuHeader from "../../components/home/TitleMenuHeader";
import Separator from "../../components/common/Separator";
import { getUser } from "../../storage";

export default function NotificationTransferScreen() {
  const navigation = useNavigation();

  const [name, setName] = useState("");
  const [rut, setRut] = useState("");

  useEffect(() => {
    async function fetchUser() {
      const user = await getUser();
      if (user) {
        setName(user.name);
        setRut(user.rut);
      }
    }
    fetchUser();
  });

  function convertToUpperCase(text) {
    if (typeof text !== "string") {
      return "";
    }
    return text.toUpperCase();
  }

  function getFirstTwoWords(text) {
    if (!text) return "";
    const parts = text.trim().split(/\s+/);
    return parts.slice(0, 2).join(" ");
  }

  const getYesterdayDate = () => {
  const date = new Date();
  date.setDate(date.getDate() - 1); // 👈 resta 1 día

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  return `${day}/${month}/${year}`;
};

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <TitleMenuHeader
        title="Notificaciones"
        padding={26}
        size="menu2"
        gradientColors={["#FCA218", "#E96445"]}
        showBack
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* SUCCESS ROW */}
        <View style={styles.successRow}>
          <Image
            source={require("../../../assets/images/transfer_view/icons/check-green.png")}
            style={styles.successIcon}
          />

          <StyledText
            color="primary"
            font="number-bold"
            size="medium2"
            style={styles.successText}
          >
            La transferencia se ha realizado con éxito
          </StyledText>
        </View>

        {/* BACKGROUND CUT TOP */}
        <Image
          source={require("../../../assets/images/realized_view/backgrounds/cut1.png")}
          style={styles.zigzagTop}
          resizeMode="contain"
        />

        {/* CONTENT */}
        <View style={styles.content}>
          <StyledText
            color="primary"
            font="number-bold"
            size="medium2"
            style={styles.title}
          >
            Comprobante de Transferencia
          </StyledText>

          {/* MONTO */}
          <View style={styles.row}>
            <StyledText color="primary" font="number-bold" size="medium2">
              Monto
            </StyledText>

            <View style={styles.detailRight}>
              <StyledText color="primary" font="number-bold" size="menu">
                $10.000
              </StyledText>
            </View>
          </View>

          {/* DESDE */}
          <View style={styles.row}>
            <StyledText color="primary" font="number-bold" size="medium2">
              Desde
            </StyledText>

            <View style={styles.detailColumn}>
              <StyledText
                color="primary"
                font="number-bold"
                size="medium"
                style={{ textTransform: "uppercase" }}
              >
                {convertToUpperCase(getFirstTwoWords(name))}
              </StyledText>

              <StyledText color="soft" font="number-regular" size="normal">
                CuentaRUT
              </StyledText>

              <StyledText color="soft" font="number-regular" size="normal">
                0000{rut}
              </StyledText>
            </View>
          </View>

          {/* HACIA */}
          <View style={styles.row}>
            <StyledText color="primary" font="number-bold" size="medium2">
              Hacia
            </StyledText>

            <View style={styles.detailColumn}>
              <StyledText color="primary" font="number-bold" size="medium2">
                Carlos Iturra
              </StyledText>

              <StyledText color="soft" font="number-regular" size="normal">
                20669584-6
              </StyledText>

              <StyledText color="soft" font="number-regular" size="normal">
                Bci/machbank
              </StyledText>

              <StyledText color="soft" font="number-regular" size="normal">
                Chequera Electrónica
              </StyledText>

              <StyledText color="soft" font="number-regular" size="normal">
                777020669584
              </StyledText>
            </View>
          </View>

          {/* ASUNTO */}
          <View style={{ marginBottom: -20 }}>
            <StyledText color="primary" font="number-bold" size="medium2">
              Asunto
            </StyledText>
          </View>

          {/* LINE */}
          <Separator></Separator>

          {/* FECHA */}
          <View style={styles.row2}>
            <StyledText color="primary" font="number-bold" size="medium2">
              Fecha
            </StyledText>

            <View style={styles.detailRight}>
              <StyledText color="soft" font="number-regular" size="medium2">
                {getYesterdayDate()}
              </StyledText>
            </View>

            <Image
              source={require("../../../assets/images/realized_view/icons/seal.png")}
              style={styles.seal}
            />
          </View>

          {/* HORA */}
          <View style={styles.row2}>
            <StyledText color="primary" font="number-bold" size="medium2">
              Hora
            </StyledText>

            <View style={styles.detailRight}>
              <StyledText color="soft" font="number-regular" size="medium2">
                20:17:02
              </StyledText>
            </View>
          </View>

          {/* TRANSACCION */}
          <View style={styles.row2}>
            <StyledText color="primary" font="number-bold" size="medium2">
              N° Transacción
            </StyledText>

            <View style={styles.detailRight}>
              <StyledText color="soft" font="number-regular" size="medium2">
                8015454
              </StyledText>
            </View>
          </View>
        </View>

        {/* BACKGROUND CUT BOTTOM */}
        <Image
          source={require("../../../assets/images/realized_view/backgrounds/cut2.png")}
          style={styles.zigzagBottom}
          resizeMode="stretch"
        />

        {/* SHARE BUTTON */}
        <Pressable style={styles.shareBtn}>
          <Image
            source={require("../../../assets/images/realized_view/icons/share.png")}
            style={styles.shareIcon}
          />

          <StyledText color="white" font="number-bold" size="menu">
            Compartir
          </StyledText>
        </Pressable>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  successRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 22,
    paddingVertical: 18,
  },

  successIcon: {
    width: 42,
    height: 42,
    marginRight: 18,
    top: 8,
    resizeMode: "contain",
  },

  successText: {
    marginTop: 2,
  },

  zigzagTop: {
    position: "absolute",
    top: -26,
    left: 0,
    width: "180%",
    height: 150,
    zIndex: -1,
  },

  zigzagBottom: {
    position: "absolute",
    bottom: -25,
    left: -140,
    width: "180%",
    height: 150,
    zIndex: -1,
  },

  content: {
    paddingHorizontal: 26,
    paddingTop: 55,
    paddingBottom: 15,
  },

  title: {
    textAlign: "center",
    marginBottom: 22,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  row2: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  detailColumn: {
    width: "60%",
    gap: 7,
  },

  detailRight: {
    width: "60%",
  },

  separator: {
    borderBottomWidth: 1,
    color: COLORS.soft,
    marginTop: 0,
    marginBottom: 22,
  },

  seal: {
    width: 62,
    height: 62,
    position: "absolute",
    right: 10,
    top: 0,
    opacity: 0.5,
    resizeMode: "contain",
  },

  shareBtn: {
    backgroundColor: COLORS.orange,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginHorizontal: 70,
    borderRadius: 40,
    paddingVertical: 10,
    marginTop: 48,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 6,
  },

  shareIcon: {
    width: 24,
    height: 24,
    resizeMode: "contain",
  },
});
