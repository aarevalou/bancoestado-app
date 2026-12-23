import React, { useState, useRef } from "react";
import { View, Pressable, Image, StyleSheet, Animated } from "react-native";
import TransferMenu from "../home/TransferMenu";
import { useNavigation } from "@react-navigation/native";
import { COLORS } from "../../styles";
import StyledText from "../common/StyledText";

export default function BottomNavigation({
  currentTab,
  onTabChange,
  onTransferPress,
}) {
  const navigation = useNavigation();
  const [isTransferMenuVisible, setTransferMenuVisible] = useState(false);

  const slideAnim = useRef(new Animated.Value(400)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const transferSlideAnim = useRef(new Animated.Value(400)).current;
  const overlayAnim = useRef(new Animated.Value(0)).current;

  const showTransferMenu = () => {
    setTransferMenuVisible(true);
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: false,
      }),
      Animated.timing(transferSlideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
      }),
      Animated.timing(overlayAnim, {
        toValue: 0.5,
        duration: 300,
        useNativeDriver: false,
      }),
    ]).start();
  };

  const hideTransferMenu = () => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 400,
        duration: 400,
        useNativeDriver: false,
      }),
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: false,
      }),
      Animated.timing(transferSlideAnim, {
        toValue: 400,
        useNativeDriver: false,
      }),
      Animated.timing(overlayAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: false,
      }),
    ]).start(() => setTransferMenuVisible(false));
  };

  return (
    <View style={styles.container}>
      <Pressable style={styles.tab} onPress={() => onTabChange("home")}>
        <View style={styles.iconContainer}>
          <Image
            source={
              currentTab === "home"
                ? require("../../../assets/images/common/navigation bar/home1.png")
                : require("../../../assets/images/common/navigation bar/home2.png")
            }
            resizeMode="contain"
            style={styles.icon}
          />
          <StyledText style={styles.tabText} font="bold" size="subtitle">
            Inicio
          </StyledText>
        </View>
      </Pressable>

      <Pressable style={styles.tab} onPress={onTransferPress}>
        <View style={styles.iconContainer}>
          <Image
            source={require("../../../assets/images/common/navigation bar/transfer2.png")}
            style={styles.icon}
          />
          <StyledText style={styles.tabText} font="bold" size="subtitle">
            Transferir
          </StyledText>
        </View>
      </Pressable>

      <Pressable style={styles.tab} onPress={() => onTabChange("security")}>
        <View style={styles.iconContainer}>
          <Image
            source={
              currentTab === "security"
                ? require("../../../assets/images/common/navigation bar/security1.png")
                : require("../../../assets/images/common/navigation bar/security2.png")
            }
            style={styles.icon}
          />
          <StyledText style={styles.tabText} font="bold" size="subtitle">
            Seguridad
          </StyledText>
        </View>
      </Pressable>

      <Pressable style={styles.tab} onPress={() => onTabChange("more")}>
        <View style={styles.iconContainer}>
          <Image
            source={
              currentTab === "more"
                ? require("../../../assets/images/common/navigation bar/more1.png")
                : require("../../../assets/images/common/navigation bar/more2.png")
            }
            resizeMode="contain"
            style={[styles.iconmore, currentTab === "more"]}
          />
          <StyledText style={styles.tabText} font="bold" size="subtitle">
            Más
          </StyledText>
        </View>
      </Pressable>
      {isTransferMenuVisible && (
        <TransferMenu
          slideAnim={slideAnim}
          overlayAnim={overlayAnim}
          transferSlideAnim={transferSlideAnim}
          onClose={hideTransferMenu}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 20,
    flexDirection: "row",
    backgroundColor: "white",
    borderTopWidth: 1,
    borderTopColor: "#eee",
    paddingBottom: 34,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  iconContainer: {
    alignItems: "center",
    height: 60,
    paddingBottom: 0,
  },
  icon: {
    transform: [{ scale: 0.45 }],
  },
  iconmore: {
    transform: [{ scale: 0.45 }],
    marginTop: 6,
  },
  tabText: {
    color: COLORS.primary,
    marginTop: 5,
    textAlign: "center",
    position: "absolute",
    bottom: 0,
  },
});
