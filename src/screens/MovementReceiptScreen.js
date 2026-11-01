import React from "react";
import {
  Image,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  View,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import StyledText from "../components/common/StyledText";
import StyledButton from "../components/common/StyledButton";
import { COLORS } from "../styles";

const cutBackground = require("../../assets/images/realized_view/backgrounds/cut.png");
const checkImage = require("../../assets/images/common/buttons/check.png");
const backImage = require("../../assets/images/common/icons/back-arrow.png");
const shareImage = require("../../assets/images/realized_view/icons/share.png");

function formatAmount(amount) {
  const numericAmount = parseInt(String(amount ?? 0).replace(/\D/g, ""), 10) || 0;
  return numericAmount.toLocaleString("es-CL");
}

function formatDate(date) {
  if (!date) return "N/A";
  const parsedDate = new Date(date);
  const day = String(parsedDate.getDate()).padStart(2, "0");
  const month = String(parsedDate.getMonth() + 1).padStart(2, "0");
  const year = String(parsedDate.getFullYear()).slice(-2);
  return `${day}/${month}/${year}`;
}

function formatTime(date) {
  if (!date) return "N/A";
  const parsedDate = new Date(date);
  const hours = String(parsedDate.getHours()).padStart(2, "0");
  const minutes = String(parsedDate.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

export default function MovementReceiptScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { name = "Movimiento", amount = 0, date, t_number } = route.params || {};
  const formattedAmount = `$${formatAmount(amount)}`;

  const shareReceipt = async () => {
    await Share.share({
      message: [
        "Detalle de transferencia",
        `N° de operación: ${t_number ?? "N/A"}`,
        `Descripción: ${name}`,
        `Monto: ${formattedAmount}`,
        `Fecha de operación: ${formatDate(date)}`,
        `Hora de operación: ${formatTime(date)}`,
      ].join("\n"),
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
          accessibilityLabel="Volver"
          hitSlop={10}
        >
          <Image source={backImage} style={styles.backIcon} resizeMode="contain" />
        </Pressable>
      </View>

      <View style={styles.receipt}>
        <ScrollView
          contentContainerStyle={styles.receiptContent}
          showsVerticalScrollIndicator={false}
        >
          <Image source={checkImage} style={styles.checkIcon} resizeMode="contain" />
          <StyledText color="primary" font="number-bold" size="menu" style={styles.title}>
            Detalle de transferencia
          </StyledText>

          <View style={styles.operationPill}>
            <StyledText color="primary" font="number-bold" size="medium2">
              N° de operación: {t_number ?? "N/A"}
            </StyledText>
          </View>

          <View style={styles.details}>
            <DetailRow label="Descripción" value={name} />
            <DetailRow label="Monto" value={formattedAmount} />
            <DetailRow label="Fecha de operación" value={formatDate(date)} />
            <DetailRow label="Hora de operación" value={formatTime(date)} />
          </View>
        </ScrollView>
      </View>

      <View style={styles.footer}>
        <Image
          source={cutBackground}
          style={styles.cutBackground}
          resizeMode="stretch"
          pointerEvents="none"
        />
        <StyledButton
          title="Compartir comprobante"
          enabled
          source={shareImage}
          onPress={shareReceipt}
        />
        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
        >
          <StyledText color="blue" font="number-bold" size="medium">
            Volver
          </StyledText>
        </Pressable>
      </View>
    </View>
  );
}

function DetailRow({ label, value }) {
  return (
    <View style={styles.detailRow}>
      <StyledText color="primary" font="number-regular" size="medium2" style={styles.label}>
        {label}
      </StyledText>
      <StyledText color="primary" font="number-bold" size="medium2" style={styles.value}>
        {value}
      </StyledText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
    paddingTop: 2,
  },
  header: {
    height: 50,
    paddingHorizontal: 21,
    justifyContent: "center",
    backgroundColor: COLORS.white,
  },
  backIcon: {
    width: 16,
    height: 16,
  },
  receipt: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  receiptContent: {
    flexGrow: 1,
    paddingHorizontal: 50,
    paddingTop: 50,
    paddingBottom: 24,
  },
  checkIcon: {
    width: 42,
    height: 42,
    marginTop: 16,
    alignSelf: "center",
  },
  title: {
    textAlign: "center",
    marginTop: 22,
  },
  operationPill: {
    alignSelf: "center",
    backgroundColor: "#D8DCF0",
    borderRadius: 100,
    paddingHorizontal: 8,
    paddingVertical: 5,
    marginTop: 18,
  },
  details: {
    marginTop: 96,
    gap: 12,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  label: {
    flex: 1.4,
    paddingRight: 10,
  },
  value: {
    flex: 1.2,
  },
  footer: {
    height: "32%",
    minHeight: 220,
    paddingHorizontal: 25,
    paddingTop: 30,
  },
  cutBackground: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%"
  },
  backButton: {
    borderColor: COLORS.blue,
    borderWidth: 2,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 16,
    paddingHorizontal: 2,
    paddingVertical: 8,
    width: "100%",
  },
});