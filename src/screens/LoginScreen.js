import React, { useState, useRef, useEffect } from "react";
import { useNavigation, useRoute } from "@react-navigation/native";
import {
  View,
  ImageBackground,
  StyleSheet,
  Image,
  Pressable,
  Modal,
  TouchableOpacity,
} from "react-native";
import Video from "react-native-video";
import { Animated, Easing } from "react-native";
import { Platform } from "react-native";
import { COLORS } from "../styles";
import StyledText from "../components/common/StyledText";
import LoginForm from "../components/login/LoginForm";
import { ToastAndroid, StatusBar } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { initialTransfers, initialUser } from "../InitialData";
import { resetAppData, simulateLoading } from "../utils/utils";
import { getUser } from "../storage";

export default function LoginScreen() {
  const [showLoginForm, setShowLoginForm] = useState(false);
  const navigation = useNavigation();
  const route = useRoute();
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

  const [videoVisible, setVideoVisible] = useState(false);
  const videoRef = useRef(null);

  const [tapCount, setTapCount] = useState(0);
  const timeoutRef = useRef(null);

  const [expanded, setExpanded] = useState(false);

  const slideAnim = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  const handlePress = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    const newCount = tapCount + 1;

    if (newCount === 5) {
      resetAppData();
      ToastAndroid.show("Datos Restablecidos!", ToastAndroid.SHORT);
      console.log("Datos Restablecidos!");
      setTapCount(0);
    } else {
      setTapCount(newCount);

      timeoutRef.current = setTimeout(() => {
        setTapCount(0);
      }, 2000);
    }
  };

  const resetData = async () => {
    AsyncStorage.clear();
    initialUser();
    initialTransfers();
  };

  const showInput = () => {
    setShowLoginForm(true);
  };

  const goToEmergency = () => {
    navigation.navigate("Emergency");
  };

  const goToApiForm = () => {
    navigation.navigate("ApiForm");
  };

  function getFirstWord(text) {
    if (!text) return "";
    return text.trim().split(/\s+/)[0]; // Divide por cualquier cantidad de espacios
  }

  const toggleQuickAccess = () => {
    const toValue = expanded ? 0 : 1;

    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue,
        duration: 280,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(rotateAnim, {
        toValue,
        duration: 280,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start();

    setExpanded(!expanded);
  };

  const translateY = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -120], // 👈 cuánto sube (ajústalo)
  });

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "180deg"],
  });

  return (
    <View style={styles.container}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />
      <ImageBackground
        source={require("../../assets/images/login_view/backgrounds/orange.png")}
        style={styles.background}
        resizeMode="cover"
      >
        <View
          style={{
            width: "102%",
            height: "8%",
            overflow: "hidden",
            backgroundColor: "#fff",
          }}
        >
          {Platform.OS === "web" ? (
            <video
              src={require("../../assets/videos/banner.mp4")}
              style={{
                width: "102%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center 26%",
                transform: "translateX(-4px)",
              }}
              autoPlay
              loop
              muted
            />
          ) : (
            <Video
              ref={videoRef}
              source={require("../../assets/videos/banner.mp4")}
              style={[
                {
                  width: "100%",
                  height: 150,
                  transform: [{ translateY: -16 }, { translateX: -2 }],
                },
                { opacity: videoVisible ? 1 : 0 },
              ]}
              resizeMode="cover"
              repeat
              muted
              paused={false}
              onLoad={() => {
                videoRef.current?.seek(0.5); // inicia en 0.5s si quieres
              }}
              onReadyForDisplay={() => {
                setTimeout(() => {
                  setVideoVisible(true);
                }, 150); // delay para evitar flash negro
              }}
            />
          )}
        </View>
        <Image
          source={require("../../assets/banco-estado-logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <StyledText
          color="white"
          font="bold"
          size="balance"
          style={{ marginTop: 30, marginBottom: 30 }}
        >
          Hola {getFirstWord(name)}
        </StyledText>
        <Pressable style={styles.loginButton} onPress={showInput}>
          <StyledText color="orange" font="extrabold" size="title">
            Ingresar
          </StyledText>
        </Pressable>
        <TouchableOpacity onPress={goToApiForm}>
          <StyledText
            color="white"
            font="bold"
            size="title"
            style={{ marginTop: 16 }}
          >
            ¿Olvidaste tu clave?
          </StyledText>
        </TouchableOpacity>
        <TouchableOpacity style={styles.bePassButton} onPress={handlePress}>
          <Image
            source={require("../../assets/images/login_view/icons/be-pass.png")}
            style={{ width: 32, height: 26, marginRight: 10 }}
          ></Image>
          <StyledText
            color="soft2"
            font="extrabold"
            size="medium"
            style={{ marginTop: -1, marginLeft: 18 }}
          >
            Autoriza tus operaciones
          </StyledText>
          <View
            style={{ marginLeft: 48, alignItems: "flex-end", marginTop: 2 }}
          >
            <Image
              source={require("../../assets/images/login_view/icons/back-arrow.png")}
              style={{ width: 9, height: 17 }}
            />
          </View>
        </TouchableOpacity>
        <Animated.View
          style={[styles.quickAccessContainer, { transform: [{ translateY }] }]}
        >
          <Pressable style={styles.topArrowBtn} onPress={toggleQuickAccess}>
            <Animated.Image
              source={require("../../assets/images/login_view/icons/arrow.png")}
              style={[styles.topArrow, { transform: [{ rotate }] }]}
            />
          </Pressable>
          <StyledText
            color="white"
            font="number-regular"
            size="tiny"
            style={styles.version}
          >
            Versión 7.10.3.51957 R 125
          </StyledText>
          <StyledText
            color="soft2"
            font="extrabold"
            size="normal"
            style={{ marginTop: 6, marginBottom: 2 }}
          >
            Accesos rápidos
          </StyledText>
          {/* Accesos rápidos */}
          <View style={styles.quickAccessButtons}>
            <Pressable style={styles.card}>
              <Image
                source={require("../../assets/images/login_view/icons/icon5.png")}
                style={styles.quickAccessIcon}
              />
              <StyledText
                color="primary"
                size="tiny"
                font="number-bold"
                style={{
                  textAlign: "center",
                  lineHeight: 14,
                  marginBottom: 14,
                }}
              >
                RutPay
              </StyledText>
            </Pressable>
            <Pressable style={styles.card}>
              <Image
                source={require("../../assets/images/login_view/icons/icon1.png")}
                style={styles.quickAccessIcon}
              />
              <StyledText
                color="primary"
                size="tiny"
                font="number-bold"
                style={{
                  textAlign: "center",
                  lineHeight: 14,
                  marginBottom: 14,
                }}
              >
                Pasaje QR RED
              </StyledText>
            </Pressable>
            <Pressable style={styles.card}>
              <Image
                source={require("../../assets/images/login_view/icons/icon2.png")}
                style={styles.quickAccessIcon}
              />
              <StyledText
                color="primary"
                size="tiny"
                font="number-bold"
                style={{
                  textAlign: "center",
                  lineHeight: 14,
                  marginBottom: 14,
                }}
              >
                Pagar o girar con QR
              </StyledText>
            </Pressable>
            <Pressable style={styles.card}>
              <Image
                source={require("../../assets/images/login_view/icons/icon3.png")}
                style={styles.quickAccessIcon}
              />
              <StyledText
                color="primary"
                size="tiny"
                font="number-bold"
                style={{
                  textAlign: "center",
                  lineHeight: 14,
                  marginBottom: 14,
                }}
              >
                Pasaje QR Conecta
              </StyledText>
            </Pressable>
            <Pressable style={styles.card}>
              <Image
                source={require("../../assets/images/login_view/icons/icon4.png")}
                style={styles.quickAccessIcon}
              />
              <StyledText
                color="primary"
                size="tiny"
                font="number-bold"
                style={{
                  textAlign: "center",
                  lineHeight: 14,
                  marginBottom: 14,
                }}
              >
                Bus, tren y transfer
              </StyledText>
            </Pressable>

            <Pressable style={styles.card} onPress={goToEmergency}>
              <Image
                source={require("../../assets/images/login_view/icons/icon6.png")}
                style={styles.quickAccessIcon}
              />
              <StyledText
                color="primary"
                size="tiny"
                font="number-bold"
                style={{
                  textAlign: "center",
                  lineHeight: 14,
                  marginBottom: 14,
                }}
              >
              Emergencias    y ayuda
              </StyledText>
            </Pressable>
            <View style={styles.invisible} />
            <View style={styles.invisible} />
          </View>
        </Animated.View>
        <Modal visible={showLoginForm} transparent animationType="none">
          <View style={styles.modalContainer}>
            <LoginForm
              onSuccess={(shouldNavigate = true) => {
                setShowLoginForm(false);
                if (shouldNavigate) {
                  simulateLoading(
                    navigation,
                    route,
                    "Main",
                    {},
                    {
                      firstDelay: 1200,
                      returnDelay: 800,
                      secondDelay: 600,
                    },
                  );
                }
              }}
            />
          </View>
        </Modal>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  background: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    width: "100%",
    height: "100%",
  },
  adBanner: {
    width: "100%",
    height: 80,
    backgroundColor: "#FFFFFF",
  },
  adImage: {
    width: 140,
    height: 65,
  },
  investButton: {
    backgroundColor: COLORS.blue,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginRight: 15,
    borderRadius: 20,
  },
  investButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 12,
  },
  logo: {
    width: 165,
    height: 65,
    marginTop: 45,
    marginBottom: 10,
  },
  loginButton: {
    backgroundColor: "#FFFFFF",
    paddingVertical: 17,
    paddingHorizontal: 105,
    borderRadius: 30,
    marginBottom: 20,
    marginTop: 10,
  },
  loginButtonText: {
    color: "#E65100",
    fontWeight: "bold",
    fontSize: 18,
  },
  version: {
    fontSize: 10,
    opacity: 0.7,
    zIndex: 10,
    marginTop: -35,
    alignItems: "flex-end",
    alignSelf: "flex-end",
  },
  bePassButton: {
    backgroundColor: "#FFFFFF",
    padding: 11,
    borderRadius: 10,
    marginTop: 50,
    width: 320,
    alignItems: "center",
    flexDirection: "row",
  },
  bePassText: {
    color: "#333333",
    fontWeight: "bold",
  },
  quickAccessContainer: {
    position: "absolute",
    bottom: -135,
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    paddingBottom: 18,
    justifyContent: "space-around",
    paddingTop: 13,
    paddingHorizontal: 10,
    gap: 7,
  },
  quickAccessButton: {
    alignItems: "center",
    width: 70,
  },
  quickAccessButtons: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  quickAccessIcon: {
    width: 32,
    height: 32,
    marginBottom: 8,
    marginTop: 1,
  },
  quickAccessText: {
    fontSize: 12,
    textAlign: "center",
    color: "#000000",
  },
  topArrow: {
    width: 32,
    height: 32,
  },
  topArrowBtn: {
    position: "absolute",
    top: -13,
    left: "50%",
    zIndex: 99,
    width: 32,
    height: 32,
    transform: [{ translateX: -16 }],
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    flexDirection: "column",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 10,
    boxShadow: "0px 0px 11px rgba(0, 0, 0, 0.15)",
    //elevation: 10,
    flexBasis: "23%",
    height: 100,
    paddingVertical: 15,
    paddingHorizontal: 5,
    marginBottom: 18,
  },
  invisible: {
    flexDirection: "column",
    alignItems: "center",
    flexBasis: "23%",
    height: 100,
    paddingVertical: 15,
    paddingHorizontal: 5,
    marginVertical: 4,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "flex-start",
  },
});
