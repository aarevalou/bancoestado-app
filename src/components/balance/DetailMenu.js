import React from "react";
import { Animated, View, Pressable, StyleSheet, Text } from "react-native";
import StyledText from "../common/StyledText";
import CustomDashedLine from "./CustomDashedLine";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../styles";

export const formatFullDateSpanish = (isoDateString) => {
  const date = new Date(isoDateString);
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };

  return date.toLocaleDateString("es-ES", options);
};

export const formatHourSpanish = (isoDateString) => {
  const date = new Date(isoDateString);
  const options = {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  };

  return date.toLocaleTimeString("es-ES", options).replace(":", ":") + " h";
};

function formatCLP(amount) {
  if (isNaN(amount)) return "$ 0";

  return "- $ " + Number(amount).toLocaleString("es-CL");
}

function getNextMonday(dateString) {
  const date = new Date(dateString);
  const dayOfWeek = date.getDay(); // 0 = domingo, 1 = lunes, ..., 6 = sábado

  // Si es lunes, queremos el siguiente lunes, no el mismo día
  const daysUntilMonday = (8 - dayOfWeek) % 7 || 7;
  date.setDate(date.getDate() + daysUntilMonday);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${year}-${month}-${day}T${hours}:${minutes}`;
}

export default function DetailMenu({
  overlayAnim,
  transferSlideAnim,
  onClose,
  amount,
  date,
  t_number,
}) {
  return (
    <View style={styles.modalContainer}>
      <Pressable onPress={onClose} style={StyleSheet.absoluteFill}>
        <Animated.View style={[styles.overlay, { opacity: overlayAnim }]} />
      </Pressable>

      <Animated.View
        style={[
          styles.detailMenu,
          { transform: [{ translateY: transferSlideAnim }] },
        ]}
      >
        <View style={styles.detailContainer}>
          <View style={styles.detailHeader}>
            <StyledText color="primary" size="title" font="bold">
              Detalle movimiento
            </StyledText>
            <Pressable onPress={onClose}>
              <Ionicons name="close" size={22} color="#000" />
            </Pressable>
          </View>
          <View style={styles.n_operation}>
            <View style={{ flexDirection: "row" }}>
              <StyledText size="medium" font="regular" style={{ marginTop: 1 }}>
                N° operación
              </StyledText>
              <StyledText
                size="medium"
                font="number-bold"
                style={{ marginLeft: 5 }}
              >
                {t_number}
              </StyledText>
            </View>
          </View>
          <View style={styles.detailAtribute}>
            <StyledText
              color="primary"
              font="regular"
              size="medium"
              style={styles.atribute}
            >
              Monto
            </StyledText>
            <View style={styles.detail}>
              <StyledText
                color="primary"
                font="number-bold"
                size="medium"
                style={{ marginTop: -1 }}
              >
                {formatCLP(amount)}
              </StyledText>
            </View>
          </View>
          <CustomDashedLine></CustomDashedLine>
          <View style={styles.detailAtribute}>
            <StyledText
              color="primary"
              font="regular"
              size="medium"
              style={styles.atribute}
            >
              Fecha operación
            </StyledText>
            <View style={styles.detail}>
              <StyledText
                color="primary"
                font="number-bold"
                size="medium"
                style={{ marginTop: -1 }}
              >
                {formatFullDateSpanish(date)}
              </StyledText>
            </View>
          </View>
          <View style={styles.detailAtribute}>
            <StyledText
              color="primary"
              font="regular"
              size="medium"
              style={styles.atribute}
            >
              Hora operación
            </StyledText>
            <View style={styles.detail}>
              <StyledText
                color="primary"
                font="number-bold"
                size="medium"
                style={{ marginTop: -1 }}
              >
                {formatHourSpanish(date)}
              </StyledText>
            </View>
          </View>
          <View style={styles.detailAtribute}>
            <StyledText
              color="primary"
              font="regular"
              size="medium"
              style={styles.atribute}
            >
              Canal
            </StyledText>
            <View style={styles.detail}>
              <StyledText
                color="primary"
                font="number-bold"
                size="medium"
                style={{ marginTop: -1 }}
              >
                APP
              </StyledText>
            </View>
          </View>
          <CustomDashedLine></CustomDashedLine>
          <View style={styles.detailAtribute}>
            <StyledText
              color="primary"
              font="regular"
              size="medium"
              style={styles.atribute}
            >
              Fecha contable
            </StyledText>
            <View style={styles.detail}>
              <StyledText
                color="primary"
                font="number-bold"
                size="medium"
                style={{ marginTop: -1 }}
              >
                {formatFullDateSpanish(getNextMonday(date))}
              </StyledText>
            </View>
          </View>
          <View style={styles.message}>
            <Text
              style={{
                fontSize: 12,
                fontFamily: "regular",
                lineHeight: 18,
                textAlign: "justify",
                color: "#363636",
              }}
            >
              La fecha contable no siempre coincide con la fecha en la que se
              hizo el cobro o el pago y corresponde a la fecha de asiento
              contable del ingreso o gasto.
            </Text>
          </View>
          <Pressable style={[styles.button]}>
            <StyledText color="white" size="title" font="semibold">
              Cerrar
            </StyledText>
          </Pressable>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "flex-end",
  },
  detailContainer: {
    padding: 16,
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  detailMenu: {
    width: "100%",
    alignSelf: "stretch",
    position: "absolute",
    bottom: 0,
    backgroundColor: "#fff",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingBottom: 16,
  },
  detailHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  n_operation: {
    backgroundColor: "#E7F1FE",
    borderRadius: 10,
    marginTop: 17,
    padding: 10,
    width: 178,
    marginBottom: 5,
  },
  message: {
    backgroundColor: "#F2F4F5",
    marginTop: 17,
    padding: 10,
    width: "auto",
    marginBottom: 5,
  },
  detailAtribute: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: 15,
  },
  atribute: {
    flex: 1,
  },
  detail: {
    minWidth: "60%",
    flexDirection: "column",
    gap: 5,
  },
  button: {
    backgroundColor: COLORS.orange,
    alignSelf: "center",
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 100,
    alignItems: "center",
    justifyContent: "center",
    width: 250,
    marginTop: 12,
    marginBottom: -10,
  },
});
