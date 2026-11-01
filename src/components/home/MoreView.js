import React from "react";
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
    title: "PagoRUT",
    image: require("../../../assets/images/more_view/buttons/option1.png"),
  },
  {
    id: "2",
    title: "Autorizar Giro por CajaVecina",
    image: require("../../../assets/images/more_view/buttons/option2.png"),
  },
  {
    id: "3",
    title: "Pago de servicios",
    image: require("../../../assets/images/more_view/buttons/option3.png"),
  },
  {
    id: "4",
    title: "Enviar dinero al extranjero",
    image: require("../../../assets/images/more_view/buttons/option4.png"),
  },
];

const optionData = [
  {
    id: "1",
    title: "Abrir cuenta",
    subtitle: "De Ahorro Premium, Ahorro Vivienda y más",
    image: require("../../../assets/images/more_view/icons/icon1.png"),
  },
  {
    id: "2",
    title: "Solicitar avance",
    subtitle: "Simula y solicita un avance de tarjeta",
    image: require("../../../assets/images/more_view/icons/icon2.png"),
  },
  {
    id: "3",
    title: "Inversiones",
    subtitle: "FFMM, Depósitos a plazo, APV y más",
    image: require("../../../assets/images/more_view/icons/icon3.png"),
  },
  {
    id: "4",
    title: "Seguros",
    subtitle: "Revisa o contrata seguros",
    image: require("../../../assets/images/more_view/icons/icon4.png"),
  },
  {
    id: "5",
    title: "Créditos",
    subtitle: "Consulta el estado de tus créditos",
    image: require("../../../assets/images/more_view/icons/icon5.png"),
  },
];

export default function MoreView() {
  const navigation = useNavigation();

  const goToScreen = (screen) => {
    navigation.navigate(screen);
  };

  return (
    <View style={styles.header}>
      <TitleMenuHeader title="+ Servicios" />

      <ScrollView
        style={{ flex: 1, marginBottom: -5 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          <StyledText color="soft2" size="normal" font="semibold">
            Para tu día a día:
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
    paddingHorizontal: 20,
  },
  menuContainer: {
    backgroundColor: "#fff",
    marginTop: 14,
    width: "100%",
    height: "auto",
  },
});
