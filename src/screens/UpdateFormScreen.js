import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  TextInput,
  Pressable,
  Alert,
  Image,
} from "react-native";
import StyledText from "../components/common/StyledText";
import { COLORS, FONT_SIZES } from "../styles";
import { updateUserName, updateUserBalance, updateUserRut } from "../storage";
import { useNavigation } from "@react-navigation/native";
import { getUser } from "../storage";

export default function UpdateFormScreen() {
  const navigation = useNavigation();

  const [newName, setNewName] = useState("");
  const [newBalance, setNewBalance] = useState("");
  const [newRut, setRut] = useState("");
  const [name, setName] = useState("");

  useEffect(() => {
    async function fetchUser() {
      const user = await getUser();
      if (user) {
        setName(user.name);
      }
    }
    fetchUser();
  });

  const handleSubmit = async () => {
    const nameTrimmed = newName.trim();
    const balanceTrimmed = newBalance.trim();
    const rutTrimmed = newRut.trim();

    if (!nameTrimmed && !balanceTrimmed && !rutTrimmed) {
      Alert.alert("Error", "Debes ingresar al menos un campo.");
      return;
    }

    if (nameTrimmed) {
      await updateUserName(nameTrimmed);
    }

    if (rutTrimmed) {
      await updateUserRut(rutTrimmed);
    }

    if (balanceTrimmed) {
      const balanceNumber = parseInt(balanceTrimmed.replace(/\D/g, ""), 10);

      if (isNaN(balanceNumber)) {
        Alert.alert("Error", "El balance debe ser un número válido.");
        return;
      }

      await updateUserBalance(balanceNumber);
    }

    navigation.navigate("Login");
  };

  function getFirstWord(text) {
    if (!text) return "";
    return text.trim().split(/\s+/)[0]; // Divide por cualquier cantidad de espacios
  }

  function convertToUpperCase(text) {
    if (typeof text !== "string") {
      return "";
    }
    return text.toUpperCase();
  }

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Pressable style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Image
            source={require("../../assets/images/login_view/icons/back-arrow-2.png")}
            style={styles.backIcon}
          />
        </Pressable>

        <StyledText color="primary" font="number-bold" size="menu">
          Editar perfil
        </StyledText>
      </View>

      {/* PROFILE PHOTO */}
      <View style={styles.photoSection}>
        <StyledText color="primary" font="number-regular" size="title">
          Mi foto de perfil
        </StyledText>

        <View style={styles.avatarWrapper}>
          <Image
            source={require("../../assets/images/login_view/icons/profile.png")}
            style={styles.avatar}
          />
        </View>
      </View>

      {/* FORM */}
      <View style={styles.form}>
        {/* ALIAS */}
        <StyledText color="primary" font="number-bold" size="medium2">
          Alias
        </StyledText>

        <TextInput
          style={styles.input}
          placeholder={convertToUpperCase(getFirstWord(name))}
          placeholderTextColor={COLORS.primary}
          value={newName}
          onChangeText={setNewName}
        />

        {/* CUENTA */}
        <StyledText
          color="primary"
          font="number-bold"
          size="medium2"
          style={{ marginTop: 14 }}
        >
          Cuenta
        </StyledText>

        <View style={styles.inputDisabled}>
          <StyledText color="primary" font="number-bold" size="menu">
            CUENTARUT N°20669584
          </StyledText>

          <Image
            source={require("../../assets/images/login_view/icons/down-arrow.png")}
            style={styles.arrowIcon}
          />
        </View>

        {/* EMAIL */}
        <StyledText
          color="primary"
          font="number-bold"
          size="medium2"
          style={{ marginTop: 18 }}
        >
          Email
        </StyledText>

        <TextInput
          style={styles.input}
          placeholder={"a.a****@ufromail.cl"}
          placeholderTextColor={COLORS.primary}
          value={newRut}
          onChangeText={setRut}
        />

        {/* CELULAR */}
        <StyledText
          color="primary"
          font="number-bold"
          size="medium2"
          style={{ marginTop: 18 }}
        >
          Número de celular
        </StyledText>

        <View style={styles.phoneRow}>
          <View style={styles.phonePrefix}>
            <StyledText color="primary" font="number-bold" size="menu">
              +56
            </StyledText>
          </View>

          <TextInput
            style={styles.input}
            placeholder="*****8661"
            placeholderTextColor={COLORS.soft}
            keyboardType="numeric"
            value={newBalance}
            onChangeText={setNewBalance}
          />
        </View>
        <Pressable style={styles.saveBtn} onPress={handleSubmit}>
          <StyledText color="white" font="number-bold" size="menu">
            Guardar
          </StyledText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F7F9",
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginBottom: 25,
  },

  backBtn: {
    width: 35,
    height: 35,
    justifyContent: "center",
    alignItems: "center",
  },

  backIcon: {
    width: 18,
    height: 18,
    resizeMode: "contain",
  },

  photoSection: {
    alignItems: "center",
    marginBottom: 10,
  },

  avatarWrapper: {
    width: 110,
    height: 110,
    justifyContent: "center",
    alignItems: "center",
  },

  avatar: {
    width: 100,
    height: 100,
    resizeMode: "contain",
  },

  editPhotoBtn: {
    position: "absolute",
    bottom: 5,
    right: 5,
    width: 36,
    height: 36,
    borderRadius: 30,
    backgroundColor: COLORS.blue,
    justifyContent: "center",
    alignItems: "center",
  },

  pencilIcon: {
    width: 18,
    height: 18,
    resizeMode: "contain",
  },

  form: {
    flex: 1,
  },

  input: {
    borderWidth: 1.5,
    borderColor: "#D0D4DA",
    width: "100%",
    borderRadius: 4,
    paddingVertical: 11,
    paddingHorizontal: 14,
    justifyContent: "center",
    fontSize: FONT_SIZES.menu,
    fontWeight: "500",
    fontFamily: "number-bold",
    color: COLORS.primary,
    backgroundColor: "#fff",
  },

  inputDisabled: {
    borderWidth: 1.5,
    borderColor: "#D0D4DA",
    borderRadius: 4,
    paddingVertical: 9,
    paddingHorizontal: 14,
    marginTop: 4,
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  arrowIcon: {
    width: 18,
    height: 18,
    resizeMode: "contain",
    opacity: 0.7,
  },

  phoneRow: {
    flexDirection: "row",
    width: "81%",
    marginTop: 4,
    gap: 0,
  },

  phonePrefix: {
    width: 70,
    borderWidth: 1.5,
    borderColor: "#D0D4DA",
    borderRadius: 4,
    paddingVertical: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  phoneNumber: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: "#D0D4DA",
    backgroundColor: "#fff",
    borderRadius: 4,
    paddingVertical: 9,
    paddingHorizontal: 14,
    justifyContent: "center",
  },

  saveBtn: {
    backgroundColor: COLORS.orange,
    borderRadius: 40,
    paddingVertical: 9,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 56,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
  },
});
