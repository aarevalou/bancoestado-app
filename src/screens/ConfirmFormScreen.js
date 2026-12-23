import { useState, useEffect, useRef } from "react";
import {
  View,
  Pressable,
  Image,
  StyleSheet,
  ScrollView,
  Animated,
  TouchableOpacity,
  TextInput,
  Text,
  Platform,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import TitleHeader from "../components/common/TitleHeader";
import StyledText from "../components/common/StyledText";
import StyledButton from "../components/common/StyledButton";
import { COLORS, FONT_SIZES } from "../styles";
import { getUser } from "../storage";
import { simulateLoading, formatRUT, limpiarRut } from "../utils/utils";
import Separator from "../components/common/Separator";

export default function ConfirmFormScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const inputRef = useRef(null);
  const lockBePass = require("../../assets/images/common/icons/lock-bepass.png");

  const {
    fullname,
    rut,
    bank,
    accountType,
    accountNumber,
    amount,
    pinErrorFlag,
  } = route.params || {};

  const [pin, setPin] = useState("");
  const [menuVisible, setMenuVisible] = useState(false);
  const fadeAnim = useState(new Animated.Value(0))[0];
  const slideAnim = useState(new Animated.Value(500))[0];
  const translateY = useState(new Animated.Value(300))[0];
  const [userRut, setUserRut] = useState(0);
  const [pinError, setPinError] = useState("");
  const [pinModalVisible, setPinModalVisible] = useState(false);

  const handleContinue = () => {
    if (pin === "153045") {
      simulateLoading(
        navigation,
        route,
        "ConfirmForm",
        {
          fullname,
          rut,
          bank,
          accountType,
          accountNumber,
          amount,
          pinErrorFlag: true,
        },
        {
          firstDelay: 3500,
          returnDelay: 0,
          secondDelay: 600,
        }
      );

      return;
    }

    simulateLoading(
      navigation,
      route,
      Platform.OS === "web" ? "Realized" : "Ready",
      {
        fullname,
        rut,
        bank,
        accountType,
        accountNumber,
        amount,
      },
      {
        firstDelay: 3500,
        returnDelay: 0,
        secondDelay: 600,
      }
    );
  };

  const handleHome = async () => {
    navigation.navigate("Main");
  };

  useEffect(() => {
    async function fetchUser() {
      const user = await getUser();
      if (user) {
        setUserRut(user.rut);
      }
    }
    fetchUser();
  }, []);

  useEffect(() => {
    if (pinErrorFlag) {
      setPinModalVisible(true);
    }
  }, [pinErrorFlag]);

  const toggleMenu = () => {
    if (menuVisible) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: false,
        }),
        Animated.timing(translateY, {
          toValue: 300,
          duration: 300,
          useNativeDriver: false,
        }),
      ]).start(() => setMenuVisible(false));
    } else {
      setMenuVisible(true);
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: false,
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration: 300,
          useNativeDriver: false,
        }),
      ]).start();
    }
  };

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
  return (
    <View style={styles.header}>
      {/* MODAL QUE SE MUESTRA INMEDIATO SI pinErrorFlag === TRUE */}
      {pinModalVisible && (
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Image
              source={require("../../assets/images/transfer_view/icons/alert.png")}
              style={styles.modalImage}
            />

            <StyledText
              color="primary"
              size="big"
              font="bold"
              style={{ marginBottom: 30, marginTop: 8, textAlign: "center" }}
            >
              Lo sentimos
            </StyledText>

            <StyledText
              color="primary"
              size="medium"
              font="number-regular"
              style={{ marginBottom: 34, textAlign: "center" }}
            >
              Su transacción no puede ser atendida en este momento. Por favor
              intente más tarde (H76).
            </StyledText>

            <StyledButton title="Salir" enabled onPress={handleHome} />
          </View>
        </View>
      )}
      <TitleHeader title="Confirma y autoriza" />
      <View style={{ flex: 1, position: "relative" }}>
        <ScrollView>
          <View style={styles.title}>
            <StyledText color="primary" size="menu" font="bold">
              {toTitleCase(fullname)}
            </StyledText>
            <StyledText color="primary" size="big" font="number-bold">
              ${formatCLP(amount)}
            </StyledText>
          </View>

          <View style={styles.textContainer}>
            <StyledText
              color="primary"
              size="medium"
              font="number-medium"
              style={{ flex: 1 }}
            >
              RUT
            </StyledText>
            <StyledText
              color="primary"
              style={styles.detail}
              font="number-bold"
            >
              {formatRUT(rut)}
            </StyledText>
          </View>

          <View style={styles.textContainer}>
            <StyledText
              color="primary"
              size="medium"
              font="number-medium"
              style={{ flex: 1 }}
            >
              Banco
            </StyledText>
            <StyledText
              color="primary"
              style={styles.detail}
              font="number-bold"
            >
              {bank}
            </StyledText>
          </View>

          <View style={styles.textContainer}>
            <StyledText
              color="primary"
              size="medium"
              font="number-medium"
              style={{ flex: 1 }}
            >
              Tipo de cuenta
            </StyledText>
            <StyledText
              color="primary"
              style={styles.detail}
              font="number-bold"
            >
              {accountType === "CuentaRut" ? "CuentaRUT" : accountType}
            </StyledText>
          </View>

          <View style={styles.textContainer}>
            <StyledText
              color="primary"
              size="medium"
              font="number-medium"
              style={{ flex: 1 }}
            >
              N° Cuenta
            </StyledText>
            <StyledText
              color="primary"
              style={styles.detail}
              font="number-bold"
            >
              {accountType === "CuentaRut"
                ? limpiarRut(accountNumber).toString()
                : accountNumber}
            </StyledText>
          </View>

          <Separator />

          <View style={styles.textContainer}>
            <StyledText
              color="primary"
              size="medium"
              font="number-bold"
              style={{ flex: 1 }}
            >
              Cuenta de origen
            </StyledText>
            <StyledText
              color="primary"
              style={styles.detail}
              font="number-bold"
            >
              CuentaRUT
            </StyledText>
          </View>

          <View style={styles.textContainer}>
            <View style={{ flex: 1 }} />
            <StyledText
              color="primary"
              style={styles.detail}
              font="number-bold"
            >
              000{userRut.toString().slice(0, -1)}
            </StyledText>
          </View>

          <View style={{ marginTop: -18 }}>
            <Separator />
          </View>

          <View style={styles.buttonContainer}>
            <StyledText color="soft2" size="medium" font="extrabold">
              Autorizar transferencia con:
            </StyledText>
            <View style={{ zIndex: 1, width: "100%" }}>
              <StyledButton
                title="BE Pass"
                onPress={toggleMenu}
                enabled
                source={lockBePass}
              />
            </View>
          </View>
          <Pressable style={{ marginTop: 15, alignItems: "center" }}>
            <Text style={styles.btnCancell}>Cancelar</Text>
          </Pressable>
          {menuVisible && (
            <Animated.View style={[styles.overlay, { opacity: fadeAnim }]}>
              <TouchableOpacity style={styles.overlay} onPress={toggleMenu} />
            </Animated.View>
          )}
          {menuVisible && (
            <Animated.View
              style={[styles.menu, { transform: [{ translateY }] }]}
            >
              <TouchableOpacity onPress={toggleMenu} style={styles.closeButton}>
                <StyledText
                  color="primary"
                  font="light"
                  style={styles.closeText}
                >
                  ×
                </StyledText>
              </TouchableOpacity>
              <Image
                source={require("../../assets/images/transfer_view/icons/BE-Pass.png")}
                style={styles.image}
              />
              <StyledText
                color="soft2"
                size="medium"
                font="bold"
                style={styles.pinText}
              >
                Ingresa tu clave BE Pass
              </StyledText>
              <View style={styles.pinContainer}>
                <Pressable
                  onPress={() => inputRef.current?.focus()}
                  style={styles.pinInputArea}
                >
                  {Array(6)
                    .fill(0)
                    .map((_, index) => (
                      <Image
                        key={index}
                        source={
                          pin.length > index
                            ? require("../../assets/images/transfer_view/buttons/block-point.png")
                            : require("../../assets/images/transfer_view/buttons/block.png")
                        }
                        style={styles.pinBox}
                      />
                    ))}
                  <TextInput
                    ref={inputRef}
                    y
                    style={styles.hiddenInput}
                    keyboardType="numeric"
                    maxLength={6}
                    value={pin}
                    onChangeText={setPin}
                  />
                </Pressable>
              </View>
              <StyledButton
                title="Autorizar"
                enabled={pin.length === 6}
                onPress={handleContinue}
              />
              <StyledText
                color="blue"
                size="title"
                font="bold"
                style={{ marginTop: 35 }}
              >
                Rechazar
              </StyledText>
            </Animated.View>
          )}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flex: 1,
    backgroundColor: "#fff",
  },
  title: {
    alignItems: "center",
    justifyContent: "flex-start",
    backgroundColor: "#F5F6FB",
    paddingTop: 26,
    paddingBottom: 28,
    marginTop: 22,
    marginBottom: 10,
    marginHorizontal: 30,
    gap: 8,
  },
  cancel: {
    alignItems: "center",
    justifyContent: "flex-start",
    marginTop: 22,
    marginBottom: 20,
  },
  textContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginHorizontal: 30,
    paddingTop: 16,
  },
  buttonContainer: {
    alignItems: "flex-start",
    backgroundColor: COLORS.gray,
    borderRadius: 12,
    marginTop: 70,
    marginHorizontal: 30,
    padding: 15,
    paddingBottom: 20,
    gap: 10,
  },
  closeButton: {
    alignSelf: "flex-end",
    position: "absolute",
  },
  closeText: {
    marginTop: -10,
    fontSize: 40,
  },
  image: {
    position: "absolute",
    alignSelf: "center",
    width: 80,
    height: 80,
    marginVertical: 10,
  },
  pinText: {
    marginBottom: 10,
    marginTop: 130,
    marginBottom: 15,
    //marginLeft: -118
  },
  pinContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 60,
    gap: 10,
  },
  pinInputArea: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 15,
  },
  pinBox: {
    width: 40,
    height: 45,
  },
  hiddenInput: {
    position: "absolute",
    opacity: 0,
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    zIndex: 10,
  },
  menu: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "70%",
    backgroundColor: "white",
    padding: 15,
    alignItems: "center",
    justifyContent: "flex-start",
    zIndex: 20,
  },
  detail: {
    fontSize: FONT_SIZES.medium,
    minWidth: "47%",
    flexDirection: "column",
  },
  btnCancell: {
    fontSize: FONT_SIZES.medium,
    fontWeight: 700,
    fontFamily: "number-regular",
    color: COLORS.blue,
    textDecorationLine: "underline",
  },
  modalOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 999,
    elevation: 999,
  },

  modalBox: {
    width: "80%",
    backgroundColor: "white",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
    justifyContent: "center",
  },

  modalImage: {
    width: 70,
    height: 70,
    marginTop: 26,
    marginBottom: 30,
  },
});
