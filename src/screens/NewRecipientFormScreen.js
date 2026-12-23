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
import { formatRUT } from "../utils/utils";
import { COLORS, FONT_SIZES } from "../styles";
import { getUser } from "../storage";
import BlueButton from "../components/transfer/BlueButton";

export default function NewRecipientFormScreen() {
  const route = useRoute();
  const { rut } = route.params || {};

  function clearRUT(rut) {
    return rut;
  }

  const navigation = useNavigation();
  const [fullname, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [bank, setBank] = useState("");
  const [accountType, setAccountType] = useState("");
  const [accountNumber, setAccountNumber] = useState(clearRUT(rut));
  const [userRut, setUserRut] = useState(0);
  const [balance, setBalance] = useState(0);
  const [textvalue, setTextValue] = useState("");

  const [buttons, setButtons] = useState({
    CuentaRut: "hidden",
    Corriente: "hidden",
    Vista: "hidden",
    Ahorro: "hidden",
  });

  const handleContinue = () => {
    navigation.navigate("TransferForm", {
      fullname,
      rut,
      bank,
      accountType,
      accountNumber,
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
          ])
        )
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
        ])
      )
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
      <TitleHeader title="Nuevo destinatario" />

      {/* Contenido desplazable */}
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        <StyledInput
          title="RUT"
          editable={false}
          value={rut}
          placeholder={rut}
          keyboardType="numeric"
        />

        <StyledInput
          title="Nombre y apellidos"
          placeholder="Ej.: Juan Gonzalez"
          onChangeText={(text) => setFullName(text)}
        />
        <StyledInput
          title="Banco"
          placeholder="Selecciona el banco"
          list="✓ Seleccione el banco, BancoEstado, Mercado Pago, Fintual, Prex, Copec Pay, Global66, Tapp Caja Los Andes, Prepago Tenpo, Prepago Los Héroes, La Polar Prepago, Coopeuch/Dale, Banco BBVA, Banco Consorcio, Banco Ripley/Chek, Banco Falabella, Banco Security, MUFG Banck, Banco Itaú, Banco Santander, HSBC Bank, Bice, Crop-Banca, BCI/Mach, Scotiabank-Desarrollo, Banco Internacional, Banco de Chile-Edwards"
          onChangeText={(text) => setBank(text)}
        />

        <Text style={{ marginBottom: 5, fontWeight: "700", fontSize: FONT_SIZES.normal }}>
          Selecciona el tipo de cuenta
        </Text>

        <View style={{ flexDirection: "row", gap: 10, marginTop: 16 }}>
          <BlueButton
            title="CuentaRut"
            state={buttons.CuentaRut}
            onPress={() => handlePress("CuentaRut")}
          />
          <BlueButton
            title="Corriente"
            state={buttons.Corriente}
            onPress={() => handlePress("Corriente")}
          />
          <BlueButton
            title="Vista"
            state={buttons.Vista}
            onPress={() => handlePress("Vista")}
          />
        </View>

        <BlueButton
          title="Ahorro"
          state={buttons.Ahorro}
          onPress={() => handlePress("Ahorro")}
          style={{ marginTop: 8, marginBottom: 24, width: 90 }}
        />

        <StyledInput
          title="Número de cuenta"
          editable={accountType !== "CuentaRut"}
          value={textvalue}
          placeholder={
            accountType === "CuentaRut" ? rut : "Ingresa el N° de cuenta"
          }
          keyboardType="numeric"
          onChangeText={(text) => {
            setTextValue(text);
            setAccountNumber(text);
          }}
        />

        <StyledInput
          title="Correo"
          placeholder="Ej.: ejemplo@correo.cl"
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
});
