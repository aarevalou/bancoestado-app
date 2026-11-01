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
import { SafeAreaView } from "react-native-safe-area-context";
import TitleHeader from "../components/common/TitleHeader";
import StyledText from "../components/common/StyledText";
import StyledInput from "../components/common/StyledInput";
import StyledButton from "../components/common/StyledButton";
import { formatRUT, formatCLP, limpiarRut } from "../utils/utils";
import { COLORS, FONT_SIZES } from "../styles";
import { getUser } from "../storage";
import BlueButton from "../components/transfer/BlueButton";

export default function TransferFormScreen() {
  const route = useRoute();
  const { fullname, rut, bank, accountType, accountNumber } =
    route.params || {};

  const navigation = useNavigation();
  const [email, setEmail] = useState("");
  const [userRut, setUserRut] = useState(0);
  const [balance, setBalance] = useState(0);
  const [textvalue, setTextValue] = useState("");
  const [amount, setAmount] = useState("");

  const displayAccountName = accountType;
  const needsCleaning = [
    "CuentaRut",
    "Cuenta Corriente",
    "Cuenta Vista",
    "Cuenta Ahorro",
  ].includes(accountType);

  const formattedNumber = needsCleaning
    ? limpiarRut(accountNumber).toString()
    : accountNumber;

  const [buttons, setButtons] = useState({
    CuentaRut: "hidden",
    Corriente: "hidden",
    Vista: "hidden",
    Ahorro: "hidden",
  });

  const handleContinue = () => {
    navigation.navigate("ConfirmForm", {
      fullname,
      rut,
      bank,
      accountType,
      accountNumber,
      amount,
    });
  };

  useEffect(() => {
    async function fetchUser() {
      const user = await getUser();
      if (user) {
        setUserRut(user.rut);
        setBalance(user.balance || 0);
      }
    }
    fetchUser();
  }, []);

  useEffect(() => {
    if (bank) {
      const availableAccounts =
        bank === "BancoEstado"
          ? ["CuentaRut", "Corriente", "Vista", "Ahorro"]
          : ["Corriente", "Vista", "Ahorro"];

      setButtons((prev) =>
        Object.fromEntries(
          Object.keys(prev).map((key) => [
            key,
            availableAccounts.includes(key) ? "enabled=false" : "hidden",
          ]),
        ),
      );
    }
  }, [bank]);

  const handlePress = (account) => {
    setButtons((prev) =>
      Object.fromEntries(
        Object.keys(prev).map((key) => [
          key,
          prev[key] === "hidden"
            ? "hidden"
            : key === account
              ? "enabled=true"
              : "enabled=false",
        ]),
      ),
    );

    setAccountType(account);

    if (account === "CuentaRut") {
      // Siempre mostrar el RUT
      setTextValue(rut);
      setAccountNumber(rut);
    } else {
      // Limpiar cada vez que cambias a un tipo distinto de CuentaRut
      setTextValue("");
      setAccountNumber("");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Mantiene el header fijo */}
      <TitleHeader title="Transferir" />

      {/* Contenido desplazable */}
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.itemText}>Cuenta de origen</Text>
        <View style={styles.boxContainer}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
            <StyledText color="primary" size="normal" font="bold">
              CuentaRUT
            </StyledText>
            <StyledText
              color="primary"
              size="subtitle"
              font="number-regular"
              style={{ marginBottom: -1.5 }}
            >
              000{userRut.toString().slice(0, -1)}
            </StyledText>
          </View>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
            <StyledText color="primary" size="medium2" font="number-extrabold">
              {formatCLP(balance)}
            </StyledText>
            <StyledText
              color="primary"
              size="subtitle"
              font="number-regular"
              style={{ marginBottom: -1.5 }}
            >
              Disponible
            </StyledText>
          </View>
        </View>

        <Text style={styles.itemText}>Destinatario</Text>
        <View style={styles.boxContainer}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <View style={{ flex: 1, gap: 4, marginTop: 4 }}>
              <StyledText
                color="primary"
                size="normal"
                font="bold"
                numberOfLines={2}
                ellipsizeMode="tail"
              >
                {fullname || "Nombre completo"}
              </StyledText>

              <StyledText color="primary" size="subtitle" font="number-regular">
                {formatRUT(rut) || "12.345.678-9"}
              </StyledText>

              <StyledText color="primary" size="subtitle" font="number-regular">
                {bank || "Banco"}
              </StyledText>

              <StyledText color="primary" size="subtitle" font="number-regular">
                {accountNumber} 
              </StyledText>
            </View>

            {/* Botón a la derecha */}
            <View style={styles.btnOther}>
              <StyledText color="blue" font="number-bold" size="subtitle">
                Agregar otra cuenta
              </StyledText>
            </View>
          </View>
        </View>

        <StyledInput
          title="Ingresa un monto"
          value={textvalue}
          placeholder="Ej.: 5000"
          keyboardType="numeric"
          onChangeText={(text) => {
            setAmount(text);
          }}
        />

        <StyledInput
          title="Incluir mensaje"
          placeholder="Ej.: Almuerzo"
          onChangeText={(text) => setEmail(text)}
        />

        {/*<View style={styles.balanceContainer}>
          <StyledText color="soft" size="subtitle" font="semibold">
            Saldo disponible
          </StyledText>
          <StyledText
            color="soft"
            size="subtitle"
            font="number-medium"
            style={{ marginLeft: 4 }}
          >
            $ {formatCLP(balance)}
          </StyledText>
        </View>*/}

        <View style={styles.messageContainer}>
          <StyledText color="soft" size="subtitle" font="semibold">
            Opcional
          </StyledText>
          <StyledText color="soft" size="subtitle" font="number-bold">
            0/25
          </StyledText>
        </View>
        <StyledButton
          title="Continuar"
          enabled={
            fullname.trim() !== "" &&
            bank.trim() !== "" &&
            accountType.trim() !== "" &&
            accountNumber.trim() !== ""
          }
          onPress={handleContinue}
        />

        <Pressable style={{ marginTop: 15, alignItems: "center" }}>
          <Text style={styles.btnCancell}>Cancelar</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  boxContainer: {
    borderColor: "#8e8e8fff",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 20,
    gap: 6,
    marginBottom: 25,
    marginTop: 2,
    justifyContent: "center",
    shadowOffset: { width: 0, height: 0 },
    shadowColor: COLORS.soft,
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollContainer: {
    paddingHorizontal: 30,
    paddingTop: 30,
    paddingBottom: 30,
  },
  optionalText: {
    marginBottom: 15,
    marginTop: -12,
  },
  balanceContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
    marginTop: -12,
  },
  messageContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    marginTop: -16,
    marginBottom: 30,
  },
  softInput2: {
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    paddingTop: 13,
    paddingBottom: 8,
    marginBottom: 15,
    height: 50,
    borderColor: COLORS.soft,
  },
  image: {
    marginTop: 8,
    marginRight: 4,
    width: 12,
    height: 8,
  },
  btnCancell: {
    fontSize: FONT_SIZES.medium,
    fontWeight: 700,
    fontFamily: "number-regular",
    color: COLORS.blue,
    textDecorationLine: "underline",
    paddingVertical: 6,
  },
  itemText: {
    marginBottom: 5,
    fontWeight: "700",
    fontSize: FONT_SIZES.title,
    color: COLORS.primary,
  },
  btnOther: {
    borderColor: COLORS.blue,
    borderWidth: 1,
    borderRadius: 20,
    alignItems: "center",
    alignSelf: "center",
    paddingHorizontal: 2,
    paddingVertical: 4,
    marginLeft: 6,
    width: FONT_SIZES.subtitle * 14,
    height: FONT_SIZES.subtitle * 2.3,
  },
});
