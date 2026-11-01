import React, { useState, useRef } from "react";
import {
  View,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Text,
  TouchableOpacity,
  Keyboard,
  Image,
} from "react-native";
import StyledText from "../common/StyledText";
import { COLORS } from "../../styles";

export default function LoginForm({ onSuccess }) {
  const [code, setCode] = useState(["", "", "", ""]);
  const inputs = useRef([]);

  const handleChange = (text, index) => {
    if (text.length > 1) {
      text = text.charAt(text.length - 1);
    }

    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);

    if (text !== "" && index < 3) {
      inputs.current[index + 1].focus();
    }

    if (newCode.join("").length === 4) {
      Keyboard.dismiss();
      setTimeout(() => {
        onSuccess();
      }, 300);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior="padding">
      <TouchableOpacity
        style={{ position: "absolute", top: 5, right: 20 }}
        onPress={() => {
          Keyboard.dismiss();
          onSuccess(false);
        }}
      >
        <Text style={{ fontSize: 35, color: COLORS.soft }}>×</Text>
      </TouchableOpacity>

      <View style={styles.formContainer}>
        <Image
          source={require("../../../assets/images/login_view/icons/lock.png")}
          style={styles.lockIcon}
          resizeMode="contain"
        ></Image>
        <StyledText font="extrabold" size="menu">
          Ingresa tu clave
        </StyledText>
        <View style={styles.inputsContainer}>
          {code.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => (inputs.current[index] = ref)}
              style={styles.input}
              keyboardType="number-pad"
              maxLength={1}
              onChangeText={(text) => handleChange(text, index)}
              value={code[index] !== "" ? "•" : ""}
              selectionColor={COLORS.blue}
              editable={true}
              selectTextOnFocus={false}
              showCursor={false}
            />
          ))}
        </View>
        <TouchableOpacity>
          <StyledText color="blue" font="extrabold" size="medium">
            ¿Problemas con tu clave?
          </StyledText>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    height: "100%",
    marginTop: "28%",
    backgroundColor: "white",
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 100,
  },
  formContainer: {
    alignItems: "center",
  },
  lockIcon: {
    width: 55,
    height: 55,
    marginBottom: 30,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
  },
  inputsContainer: {
    flexDirection: "row",
    gap: 7,
    width: "100%",
    marginBottom: 22,
    marginTop: 28,
  },
  input: {
    width: 50,
    height: 50,
    borderWidth: 2,
    borderColor: COLORS.gray, // borde plomo
    borderRadius: 6,
    textAlign: "center",
    textAlignVertical: "center",
    includeFontPadding: false,
    paddingVertical: 0,
    fontSize: 28,
    backgroundColor: "#fff",
    color: COLORS.blue, // punto azul
  },

  forgotText: {
    color: "#4169e1",
    fontWeight: "bold",
    marginTop: 10,
  },
});
