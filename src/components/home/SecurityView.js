import React, { useState, useEffect } from "react";
import {
  View,
  Pressable,
  ScrollView,
  Image,
  StyleSheet,
  Dimensions,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import TitleMenuHeader from "../../components/home/TitleMenuHeader";
import StyledText from "../../components/common/StyledText";
import OptionItem from "../../components/security/OptionItem";

const screenWidth = Dimensions.get("window").width;
const cardWidth = screenWidth / 2 - 38;

const cardsData = [
  {
    id: "1",
    title: "Bloqueo de tarjetas",
    image: require("../../../assets/images/security_view/buttons/option1.png"),
  },
  {
    id: "2",
    title: "Cambio de claves tarjetas",
    image: require("../../../assets/images/security_view/buttons/option2.png"),
  },
  {
    id: "3",
    title: "Cambio de clave App",
    image: require("../../../assets/images/security_view/buttons/option3.png"),
  },
  {
    id: "4",
    title: "Cambio de clave internet",
    image: require("../../../assets/images/security_view/buttons/option4.png"),
  },
];

const optionData = [
  {
    id: "1",
    title: "Configuración de BE Pass",
    subtitle: "Crea, cambia o desbloquea tu clave BE Pass",
    image: require("../../../assets/images/security_view/icons/icon1.png"),
  },
  {
    id: "2",
    title: "Configuración BE Face",
    subtitle: "Registra tu rostro para autorizar tus operaciones",
    image: require("../../../assets/images/security_view/icons/icon2.png"),
  },
  {
    id: "3",
    title: "Reposición y activación de tarjeta",
    subtitle: "Solicita la reposición física o digital de tu tarjeta",
    image: require("../../../assets/images/security_view/icons/icon3.png"),
  },
  {
    id: "4",
    title: "Actualización de datos",
    subtitle: "Actualiza el número celular o correo electrónico",
    image: require("../../../assets/images/security_view/icons/icon4.png"),
  },
];

export default function SecurityView() {
  const navigation = useNavigation();

  const goToScreen = (screen) => {
    navigation.navigate(screen);
  };

  return (
    <View style={styles.header}>
      <TitleMenuHeader title="Seguridad" />

      <ScrollView
        style={{ flex: 1, marginBottom: -5 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          <StyledText color="soft2" size="normal" font="semibold">
            Emergencias:
          </StyledText>

          <View style={styles.cardContainer}>
            {cardsData.map((service) => (
              <Pressable key={service.id} style={styles.card}>
                <Image source={service.image} style={styles.logo} />
                <StyledText
                  color="primary"
                  size="normal"
                  font="bold"
                  style={{
                    textAlign: "center",
                    lineHeight: 19,
                    marginBottom: 14,
                  }}
                >
                  {service.title}
                </StyledText>
              </Pressable>
            ))}
          </View>

          <StyledText color="soft2" size="normal" font="semibold">
            Más opciones:
          </StyledText>
        </View>
        <View style={styles.menuContainer}>
          {optionData.map((option) => (
            <OptionItem
              key={option.id}
              icon={option.image}
              title={option.title}
              subtitle={option.subtitle}
              onPress={() => goToScreen("Biometric")}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flex: 1,
    backgroundColor: "#F3F4F5",
  },
  container: {
    marginHorizontal: 25,
    justifyContent: "flex-start",
    paddingTop: 22,
  },
  cardContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 12,
    marginBottom: -4,
  },
  logo: {
    width: 35,
    height: 35,
    marginBottom: 10,
    marginTop: -1,
  },
  card: {
    flexDirection: "column",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 12,
    backgroundColor: "white",
    borderRadius: 8,
    boxShadow: "0px 3px 9px rgba(0, 0, 0, 0.1)",
    //elevation: 10,
    flexBasis: "47%",
    height: 100,
    marginBottom: 25,
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  menuContainer: {
    backgroundColor: "#fff",
    marginTop: 14,
    width: "100%",
    height: "auto",
  },
});
