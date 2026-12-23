import React from "react";
import { Animated, View, Pressable, StyleSheet, Image } from "react-native";
import StyledText from "../common/StyledText";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import { COLORS } from "../../styles";
import { simulateLoading } from "../../utils/utils";

export default function TransferMenu({
  overlayAnim,
  transferSlideAnim,
  onClose,
}) {
  const navigation = useNavigation();
  const route = useRoute();

  const handleContinue = () => {
    onClose();
    setTimeout(() => {
      simulateLoading(
        navigation,
        route,
        "TransferList",
        {},
        {
          firstDelay: 1200,
          returnDelay: 0,
          secondDelay: 600,
        }
      );
    }, 0);
  };

  return (
    <View style={styles.modalContainer}>
      <Pressable onPress={onClose} style={StyleSheet.absoluteFill}>
        <Animated.View style={[styles.overlay, { opacity: overlayAnim }]} />
      </Pressable>

      <Animated.View
        style={[
          styles.transferMenu,
          { transform: [{ translateY: transferSlideAnim }] },
        ]}
      >
        <View style={styles.transferHeader}>
          <StyledText color="primary" size="menu" font="semibold">
            Transferir
          </StyledText>
          <Pressable onPress={onClose}>
            <Image
              source={require("../../../assets/images/common/buttons/close2.png")}
              style={styles.closeIcon}
              resizeMode="contain"
            />
          </Pressable>
        </View>

        {/* Opciones de Transferencia */}
        <Pressable style={styles.transferOption} onPress={handleContinue}>
          <Ionicons name="people-outline" size={22} color={COLORS.blue} />
          <StyledText
            color="primary"
            size="medium"
            font="regular"
            style={styles.transferOptionText}
          >
            A terceros
          </StyledText>
          <Ionicons name="chevron-forward" size={22} color={COLORS.blue} />
        </Pressable>

        <Pressable style={styles.transferOption}>
          <Ionicons
            name="swap-horizontal-outline"
            size={24}
            color={COLORS.blue}
          />
          <StyledText
            color="primary"
            size="medium"
            font="regular"
            style={styles.transferOptionText}
          >
            Entre mis cuentas
          </StyledText>
          <Ionicons name="chevron-forward" size={24} color={COLORS.blue} />
        </Pressable>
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
    zIndex: 50,
    elevation: 50,
    justifyContent: "flex-end",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  transferMenu: {
    width: "100%",
    alignSelf: "stretch",
    position: "absolute",
    bottom: 0,
    zIndex: 2,
    elevation: 51,
    backgroundColor: "#fff",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingBottom: 90,
  },
  transferHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  closeIcon: {
    width: 32,
    height: 32,
  },
  transferOption: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  transferOptionText: {
    marginLeft: 16,
    flex: 1,
  },
});
