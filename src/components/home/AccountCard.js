import React, { useRef, useState, useEffect } from "react";
import { View, Pressable, Animated, StyleSheet, Image, Share, Modal, Dimensions } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import StyledText from "../common/StyledText";
import { COLORS } from "../../styles";
import { getUser, getTransfers } from "../../storage";

export default function AccountCard() {
  const navigation = useNavigation();
  const [showLastMovements, setShowLastMovements] = useState(false);
  const movementsAnim = useRef(new Animated.Value(0)).current;

  const [balance, setBalance] = useState(0);
  const [rut, setRut] = useState(0);
  const [userName, setUserName] = useState("");
  const [lastTransfers, setLastTransfers] = useState([]);
  const [isActionsMenuVisible, setActionsMenuVisible] = useState(false);
  const [isShareSheetVisible, setShareSheetVisible] = useState(false);
  const [isRefreshingBalance, setRefreshingBalance] = useState(false);
  const balanceRefreshAnim = useRef(new Animated.Value(0)).current;
  const shareBackdropAnim = useRef(new Animated.Value(0)).current;
  const shareSheetAnim = useRef(new Animated.Value(Dimensions.get("window").height)).current;

  useEffect(() => {
    async function fetchTransfers() {
      const transfers = await getTransfers();
      if (transfers && transfers.length > 0) {
        const filtered = transfers
          .filter((t) => t.deposit === false)
          .slice(-3)
          .reverse();
        setLastTransfers(filtered);
      }
    }
    fetchTransfers();

    async function fetchUser() {
      const user = await getUser();
      if (user) {
        setBalance(user.balance || 0);
        setRut(user.rut || "0000");
        setUserName(user.name || "");
      }
    }
    fetchUser();
  }, []);

  const toggleLastMovements = () => {
    const toValue = showLastMovements ? 0 : 1;
    setShowLastMovements(!showLastMovements);

    Animated.spring(movementsAnim, {
      toValue,
      friction: 8,
      tension: 40,
      useNativeDriver: false,
    }).start();
  };

  const Continue = (screenName) => {
    navigation.navigate(screenName);
  };

  const refreshBalance = async () => {
    setActionsMenuVisible(false);
    setRefreshingBalance(true);
    balanceRefreshAnim.setValue(0);

    const user = await getUser();
    if (user) setBalance(user.balance || 0);

    Animated.sequence([
      Animated.timing(balanceRefreshAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: false,
      }),
      Animated.timing(balanceRefreshAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: false,
      }),
    ]).start(() => setRefreshingBalance(false));
  };

  const shareAccount = async () => {
    setActionsMenuVisible(false);
    shareBackdropAnim.setValue(0);
    shareSheetAnim.setValue(Dimensions.get("window").height);
    setShareSheetVisible(true);
    requestAnimationFrame(() => {
      Animated.parallel([
        Animated.timing(shareBackdropAnim, {
          toValue: 0.28,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(shareSheetAnim, {
          toValue: 0,
          duration: 260,
          useNativeDriver: true,
        }),
      ]).start();
    });
  };

  const closeShareSheet = (onClosed) => {
    Animated.parallel([
      Animated.timing(shareBackdropAnim, {
        toValue: 0,
        duration: 180,
        useNativeDriver: true,
      }),
      Animated.timing(shareSheetAnim, {
        toValue: Dimensions.get("window").height,
        duration: 220,
        useNativeDriver: true,
      }),
    ]).start(({ finished }) => {
      if (finished) {
        setShareSheetVisible(false);
        if (onClosed) requestAnimationFrame(onClosed);
      }
    });
  };

  const shareAccountWithContact = () => {
    const rutDigits = String(rut).replace(/\D/g, "");
    const rutBody = rutDigits.slice(0, -1);
    const formattedRut = rutDigits.length > 1
      ? `${rutBody}-${rutDigits.slice(-1)}`
      : String(rut);
    const accountNumber = `000${rutBody}`;

    closeShareSheet(() => Share.share({
      message: `Comparte los datos de tu CuentaRUT para que te transfieran\n\n${userName}\n${formattedRut}\nBancoEstado\nCuentaRUT\n${accountNumber}`,
    }));
  };

  const closeShareSheetFromModal = () => {
    if (isShareSheetVisible) {
      closeShareSheet();
    } else {
      setShareSheetVisible(false);
    }
  };

  const rutDigits = String(rut).replace(/\D/g, "");
  const rutBody = rutDigits.slice(0, -1);
  const formattedRut = rutDigits.length > 1
    ? `${rutBody}-${rutDigits.slice(-1)}`
    : String(rut);
  const accountNumber = `000${rutBody}`;

  const refreshOverlayStyle = {
    backgroundColor: balanceRefreshAnim.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: ["#F4F5F7", "#EAF1FF", "#FFFFFF"],
    }),
  };

  return (
    <View style={styles.accountCard}>
      <View style={styles.accountOverlay}>
        <View style={styles.accountHeader}>
          <View style={{ flexDirection: "row" }}>
            <StyledText color="primary" size="title" font="extrabold">
              CuentaRUT
            </StyledText>
          </View>
          <StyledText
            color="primary"
            size="medium2"
            font="number-regular"
            style={{ paddingHorizontal: 4, marginTop: 1 }}
          >
            0000{rut}
          </StyledText>
        </View>

        {/* Botón de compartir en la esquina superior derecha */}
        <Pressable
          style={styles.shareButton}
          onPress={() => setActionsMenuVisible((visible) => !visible)}
          accessibilityRole="button"
          accessibilityLabel="Más opciones de la cuenta"
        >
          <Image source={require("../../../assets/images/common/buttons/points2.png")} style={{ width: 4, height: 15 }} />
        </Pressable>

        {isActionsMenuVisible && (
          <View style={styles.actionsMenu}>
            <Pressable style={styles.menuAction} onPress={refreshBalance}>
              <Ionicons name="sync-outline" size={24} color={COLORS.blue} />
              <View style={styles.menuActionText}>
                <StyledText color="blue" size="medium" font="bold">
                  Actualizar saldo
                </StyledText>
                <StyledText color="primary" size="subtitle" font="regular" style={styles.availableText}>
                  (Disponible ahora)
                </StyledText>
              </View>
            </Pressable>
            <View style={styles.menuDivider} />
            <Pressable style={styles.shareAction} onPress={shareAccount}>
              <Ionicons name="share-social-outline" size={24} color={COLORS.blue} />
              <StyledText color="blue" size="medium" font="bold" style={styles.shareActionText}>
                Compartir cuenta
              </StyledText>
            </Pressable>
          </View>
        )}

        <Modal
          visible={isShareSheetVisible}
          transparent
          animationType="none"
          statusBarTranslucent
          onRequestClose={closeShareSheetFromModal}
        >
          <View style={styles.shareModalOverlay}>
            <Animated.View
              pointerEvents="none"
              style={[StyleSheet.absoluteFill, styles.shareBackdrop, { opacity: shareBackdropAnim }]}
            />
            <Pressable
              style={StyleSheet.absoluteFill}
              onPress={closeShareSheetFromModal}
              accessibilityRole="button"
              accessibilityLabel="Cerrar datos de la cuenta"
            />
            <Animated.View
              style={[styles.shareSheet, { transform: [{ translateY: shareSheetAnim }] }]}
            >
              <StyledText
                color="primary"
                size="medium2"
                font="number-bold"
                style={styles.shareSheetTitle}
              >
                Comparte los datos de tu CuentaRUT para que te transfieran
              </StyledText>

              <View style={styles.shareAccountDetails}>
                <StyledText color="primary" size="normal" font="number-regular" style={styles.shareDetail}>
                  {userName.toUpperCase()}
                </StyledText>
                <StyledText color="primary" size="normal" font="number-regular" style={styles.shareDetail}>
                  {formattedRut}
                </StyledText>
                <StyledText color="primary" size="normal" font="number-regular" style={styles.shareDetail}>
                  BancoEstado
                </StyledText>
                <StyledText color="primary" size="normal" font="number-regular" style={styles.shareDetail}>
                  CuentaRUT
                </StyledText>
                <StyledText color="primary" size="normal" font="number-regular" style={styles.shareDetail}>
                  {accountNumber}
                </StyledText>
              </View>

              <Pressable
                style={styles.shareContactButton}
                onPress={shareAccountWithContact}
                accessibilityRole="button"
              >
                <Ionicons name="share-social-outline" size={24} color={COLORS.white} />
                <StyledText color="white" size="medium" font="bold" style={styles.shareContactText}>
                  Compartir a un contacto
                </StyledText>
              </Pressable>

              <Pressable
                style={styles.backButton}
                onPress={closeShareSheetFromModal}
                accessibilityRole="button"
              >
                <StyledText color="blue" size="medium" font="bold">
                  Volver
                </StyledText>
              </Pressable>
            </Animated.View>
          </View>
        </Modal>

        <View style={styles.balanceRow}>
          <View style={styles.balanceValueContainer}>
          <StyledText
            color="primary"
            size="big2"
            font="number-extrabold"
            style={{ marginTop: -8, marginBottom: 4 }}
          >
          ${balance.toLocaleString("es-CL")}
          </StyledText>
            {isRefreshingBalance && (
              <Animated.View pointerEvents="none" style={[styles.balanceRefreshOverlay, refreshOverlayStyle]} />
            )}
          </View>
          <Image source={require("../../../assets/images/common/icons/eye.png")} style={{ width: 19, height: 12, marginTop: -11 }} />
        </View>
        <StyledText color="primary" size="medium">
          Saldo disponible
        </StyledText>

        <View style={styles.lastMovements}>
          <Pressable style={styles.button} onPress={() => Continue("Balance")}>
            <StyledText color="white" size="normal" font="bold">
              Movimientos
            </StyledText>
          </Pressable>
          <Pressable style={styles.button2} onPress={() => Continue("Cartola")}>
            <StyledText color="blue" size="normal" font="bold">
              Cartolas
            </StyledText>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  accountCard: {
    backgroundColor: "#fff",
    margin: 16,
    marginTop: 0,
    marginBottom: 10,
    borderRadius: 10,
    paddingTop: 8,
    paddingBottom: 4,
    paddingHorizontal: 12,
    boxShadow: "0px 2px 12px rgba(0, 0, 0, 0.15)",
    //elevation: 10,
  },
  shareButton: {
    position: "absolute",
    top: 13,
    right: 10,
    zIndex: 2,
    padding: 6,
  },
  actionsMenu: {
    position: "absolute",
    top: 14,
    right: 26,
    width: 200,
    backgroundColor: COLORS.white,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: "#E2E2E2",
    paddingHorizontal: 12,
    paddingVertical: 7,
    zIndex: 3,
    elevation: 8,
    boxShadow: "0px 3px 12px rgba(0, 0, 0, 0.2)",
  },
  menuAction: {
    minHeight: 43,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  menuActionText: {
    flex: 1,
    alignItems: "center",
  },
  availableText: {
    marginTop: 2,
  },
  menuDivider: {
    height: 1,
    backgroundColor: "#E6E6E6",
    marginVertical: 2,
  },
  shareAction: {
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  shareActionText: {
    flex: 1,
    textAlign: "center",
  },
  shareModalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  shareBackdrop: {
    backgroundColor: "rgba(0, 0, 0, 1)",
  },
  shareSheet: {
    width: "100%",
    minHeight: "44%",
    maxHeight: "85%",
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingTop: 44,
    paddingBottom: 24,
    paddingHorizontal: 22,
  },
  shareSheetTitle: {
    textAlign: "center",
    marginBottom: 6,
  },
  shareAccountDetails: {
    marginBottom: 26,
  },
  shareDetail: {
    lineHeight: 26,
  },
  shareContactButton: {
    minHeight: 38,
    borderRadius: 24,
    backgroundColor: COLORS.blue,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 10,
    marginBottom: 12,
  },
  shareContactText: {
    marginLeft: 8,
    textAlign: "center",
  },
  backButton: {
    minHeight: 38,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: COLORS.blue,
    alignItems: "center",
    justifyContent: "center",
  },
  balanceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 6,
  },
  balanceValueContainer: {
    position: "relative",
  },
  balanceRefreshOverlay: {
    position: "absolute",
    top: -5,
    left: -3,
    right: -3,
    bottom: -1,
    borderRadius: 6,
  },
  accountOverlay: {
    padding: 8,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
  },
  accountHeader: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    marginBottom: 16,
  },
  lastMovements: {
    flexDirection: "row",
    gap: 8,
    paddingTop: 6,
    paddingBottom:2,
  },
  lastMovementsText: {
    fontSize: 14,
    color: "#FF6B00",
    fontWeight: "500",
  },
  movements: {
    overflow: "hidden",
  },
  movement: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  movementText: {
    fontSize: 14,
    color: "#333",
    flex: 1,
  },
  movementAmount: {
    fontSize: 14,
    color: "#FF4B4B",
    fontWeight: "500",
  },
  seeMoreButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 9,
    paddingBottom: 3,
  },
  button: {
    flex: 1,
    backgroundColor: COLORS.blue,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    alignItems: "center",
  },
  button2: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderBlockColor: COLORS.blue,
    borderWidth: 1.3,
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 20,
    alignItems: "center",
  },
});
