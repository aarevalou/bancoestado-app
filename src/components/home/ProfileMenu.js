import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  Animated,
  Pressable,
  Dimensions,
  Image,
  Linking,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import StyledText from "../common/StyledText";
import { useNavigation } from "@react-navigation/native";
import { COLORS } from "../../styles";
import { getUser } from "../../storage";

const { width } = Dimensions.get("window");
const closeImg = require("../../../assets/images/common/buttons/close2.png");
const bepassImg = require("../../../assets/images/security_view/icons/icon1.png");
const downArrow = require("../../../assets/images/home_view/icons/down-arrow.png");
const upArrow = require("../../../assets/images/home_view/icons/up-arrow.png");
const switchImg = require("../../../assets/images/home_view/icons/switch.png");
const url =
  "https://www.bancoestado.cl/content/bancoestado-public/cl/es/home/home/red-de-atencion/bancoestado-cobranzas-beco/red-de-atencion-beco---bancoestado-personas.html#/";

export default function ProfileMenu({ onClose, slideAnim, overlayAnim }) {
  const [isSettingsExpanded, setIsSettingsExpanded] = useState(false);
  const navigation = useNavigation();

  const [name, setName] = useState("");

  useEffect(() => {
    async function fetchUser() {
      const user = await getUser();
      if (user) {
        setName(user.name);
      }
    }
    fetchUser();
  }, []);

  const toggleSettings = () => {
    setIsSettingsExpanded((prev) => !prev);
  };

  const goToScreen = (screen) => {
    navigation.navigate(screen);
  };

  const goToUpdateForm = () => {
    navigation.navigate("UpdateForm");
  };

  function getFirstWord(text) {
    if (!text) return "";
    return text.trim().split(/\s+/)[0]; // Divide por cualquier cantidad de espacios
  }

  function getFirstTwoWords(text) {
    if (!text) return "";
    const parts = text.trim().split(/\s+/);
    return parts.slice(0, 2).join(" ");
  }

  function getInitials(text) {
    if (!text) return "";
    const parts = text.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "";
    return `${parts[0][0]}${parts.length > 1 ? parts[parts.length - 1][0] : ""}`.toLocaleUpperCase("es-CL");
  }

  return (
    <>
      <Pressable onPress={onClose} style={StyleSheet.absoluteFill}>
        <Animated.View style={[styles.overlay, { opacity: overlayAnim }]} />
      </Pressable>

      <Animated.View
        style={[styles.profileMenu, { transform: [{ translateX: slideAnim }] }]}
      >
        {/* HEADER */}
        <Pressable onPress={goToUpdateForm}>
          <View style={styles.headerRow} >
            <View style={styles.profileHeader}>
              <StyledText color="primary" font="regular" size="medium">
                Hola
              </StyledText>
              <StyledText color="primary" font="extrabold" size="big">
                {getFirstWord(name)}
              </StyledText>
              <StyledText color="primary" font="regular" size="medium">
                {getFirstTwoWords(name)}
              </StyledText>
            </View>
            <View style={styles.headerRight}>
              <Pressable onPress={onClose} style={styles.closeIcon}>
                <Image source={closeImg} style={styles.closeImage} resizeMode="contain" />
              </Pressable>
              <View style={styles.profileIcon}>
                <StyledText color="primary" font="bold" size="menu">
                  {getInitials(name)}
                </StyledText>
              </View>
            </View>
          </View>
        </Pressable>

        {/* MENU ITEMS */}
        <Pressable style={styles.menuItem}>
          <Image source={bepassImg} style={{ width: 22, height: 22 }} />
          <StyledText
            color="primary"
            font="regular"
            size="medium"
            style={{ marginLeft: 16 }}
          >
            BE Pass: Autoriza tus operaciones
          </StyledText>
        </Pressable>

        {/* AJUSTES DE APP */}
        <Pressable style={styles.menuItem} onPress={toggleSettings}>
          <Ionicons name="settings-outline" size={24} color={COLORS.orange} />
          <StyledText
            color="primary"
            font="regular"
            size="medium"
            style={{ marginLeft: 16, flex: 1 }}
          >
            Ajustes de App
          </StyledText>
          <Image
            source={isSettingsExpanded ? upArrow : downArrow}
            style={{ width: 16, height: 9 }}
          />
        </Pressable>

        {/* SUB-OPCIONES */}
        {isSettingsExpanded && (
          <>
            <Pressable style={styles.subOption}>
              <StyledText color="primary" font="regular" size="medium">
                Activar huella
              </StyledText>
            </Pressable>
            <Pressable style={styles.subOption}>
              <StyledText color="primary" font="regular" size="medium">
                Sincronizar notificaciones
              </StyledText>
            </Pressable>
          </>
        )}

        <Pressable style={styles.menuItem} onPress={() => goToScreen("Help")}>
          <Ionicons
            name="help-circle-outline"
            size={24}
            color={COLORS.orange}
          />
          <StyledText
            color="primary"
            font="regular"
            size="medium"
            style={{ marginLeft: 16 }}
          >
            Conoce tu App
          </StyledText>
        </Pressable>
        <Pressable style={styles.menuItem} onPress={() => Linking.openURL(url)}>
          <Ionicons name="location-outline" size={24} color={COLORS.orange} />
          <StyledText
            color="primary"
            font="regular"
            size="medium"
            style={{ marginLeft: 16 }}
          >
            Red de atención
          </StyledText>
        </Pressable>
        <Pressable
          style={styles.menuItem}
          onPress={() => goToScreen("Policies")}
        >
          <Ionicons
            name="document-text-outline"
            size={24}
            color={COLORS.orange}
          />
          <StyledText
            color="primary"
            font="regular"
            size="medium"
            style={{ marginLeft: 16 }}
          >
            Políticas de uso
          </StyledText>
        </Pressable>
        <Pressable style={styles.menuItem}>
          <Ionicons name="log-out-outline" size={24} color={COLORS.orange} />
          <StyledText
            color="primary"
            font="regular"
            size="medium"
            style={{ marginLeft: 16 }}
          >
            Cerrar sesión
          </StyledText>
        </Pressable>

        {/* HIDE BALANCE */}
        <View
          style={{
            backgroundColor: "#fff",
            paddingHorizontal: 16,
            paddingBottom: "100%",
            paddingTop: 22,
          }}
        >
        </View>
      </Animated.View>
    </>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "black",
  },
  profileMenu: {
    position: "absolute",
    top: 0,
    right: 0,
    width: width * 0.8,
    height: "100%",
    backgroundColor: "#F3F4F5",
    paddingTop: 0,
    zIndex: 100,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  profileHeader: {
    marginTop: 22,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    gap: 4,
    flex: 1,
  },
  headerRight: {
    padding: 12,
    alignItems: "center",
  },
  closeIcon: {
    marginBottom: 8,
    alignSelf: "flex-end",
  },
  closeImage: {
    width: 28,
    height: 28,
  },
  profileIcon: {
    top: 10,
    width: 42,
    height: 42,
    borderRadius: 30,
    backgroundColor: "#FFE4CCFF",
    alignItems: "center",
    justifyContent: "center",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderBottomWidth: 1.2,
    borderBottomColor: "#D9DAE0",
    backgroundColor: "#fff",
  },
  subOption: {
    padding: 16,
    borderBottomWidth: 1.2,
    borderBottomColor: "#D9DAE0",
    backgroundColor: "#eee",
  },
  hideBalanceContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 9,
    paddingVertical: 6,
    backgroundColor: "#fff",
    borderWidth: 1.2,
    borderColor: "#D9DAE0",
    borderRadius: 6,
  },
});
