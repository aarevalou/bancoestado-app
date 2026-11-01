import React, { useState, useEffect } from "react";
import { View, Image, StyleSheet, Pressable } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import TitleHeader from "../components/common/TitleHeader";
import StyledText from "../components/common/StyledText";
import StyledInput from "../components/common/StyledInput";
import StyledButton from "../components/common/StyledButton";
import { simulateLoading } from "../utils/utils";

export default function EnterRUTScreen() {
  const [isValidRUT, setIsValidRUT] = useState(false);
  const [rut, setRut] = useState("");
  const navigation = useNavigation();
  const route = useRoute();
  const [buttonImage, setButtonImage] = useState(
    require("../../assets/images/rut_view/buttons/continuar1.png"),
  );

  // Actualiza la imagen del botón según el estado de validación del RUT
  useEffect(() => {
    setButtonImage(
      isValidRUT
        ? require("../../assets/images/rut_view/buttons/continuar2.png")
        : require("../../assets/images/rut_view/buttons/continuar1.png"),
    );
  }, [isValidRUT]);

  const handleContinue = () => {
    simulateLoading(
      navigation,
      route,
      "NewRecipient",
      { rut },
      {
        firstDelay: 1400,
        returnDelay: 0,
        secondDelay: 600,
      },
    );
  };

  return (
    <View style={styles.header}>
      <TitleHeader title="Nuevo destinatario" />
      <View style={styles.container}>
        <Image
          source={require("../../assets/images/rut_view/icons/carnet.png")}
          resizeMode="contain"
          style={styles.carnet}
        />

        <StyledInput
          title="Ingresa el RUT"
          placeholder="Ej.:12.345.678-9"
          isRUT={true}
          onValidate={(valid) => setIsValidRUT(valid)}
          onChangeText={(text) => setRut(text)}
        />

        <StyledButton
          title="Continuar"
          enabled={isValidRUT}
          onPress={() => {
            // 👉 TAP NORMAL
            simulateLoading(
              navigation,
              route,
              "NewRecipient",
              { rut },
              {
                firstDelay: 1400,
                returnDelay: 0,
                secondDelay: 600,
              },
            );
          }}
          onLongPress={() => {
            navigation.navigate("LoadingPost", { rut });
          }}
          style={{ marginTop: "auto", marginBottom: 40 }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    flex: 1,
    alignItems: "center",
    marginHorizontal: 30,
    justifyContent: "flex-start",
    paddingTop: 0,
  },
  centeredText: {
    textAlign: "center",
    marginTop: 10,
    maxWidth: 300,
    marginBottom: 25,
  },
  carnet: {
    marginTop: 10,
    marginBottom: -15,
    width: 65,
  },
});
