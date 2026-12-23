import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  useWindowDimensions,
} from "react-native";
import StyledText from "../common/StyledText";
import { COLORS } from "../../styles";

const bannerData = [
  {
    id: "1",
    title: "Conoce Casaverso.cl",
    description:
      "Busca tu próxima vivienda, simula tu Crédito y obtén una preaprobación en línea.",
    buttonText: "Quiero conocer",
    image: require("../../../assets/images/home_view/icons/bar-ads-1.png"),
  },
  {
    id: "2",
    title: "Recibe tu sueldo en BancoEstado",
    description:
      "Acumula compras y participa por uno de los 20 premios de $100.000.",
    buttonText: "Conoce más",
    image: require("../../../assets/images/home_view/icons/bar-ads-2.png"),
  },
  {
    id: "3",
    title: "Recorrido siempre seguro",
    description:
      "Contrata tu seguro Automotriz y cúbrete ante daños materiales y robos a tu vehículo.",
    buttonText: "Cotiza aquí",
    image: require("../../../assets/images/home_view/icons/bar-ads-3.png"),
  },
  {
    id: "4",
    title: "Realiza tu Registro Facial",
    description:
      "Comienza a autorizar operaciones con tu rostro mediante BE Face.",
    buttonText: "Hazlo aquí",
    image: require("../../../assets/images/home_view/icons/bar-ads-4.png"),
  }
];

export default function BannerCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollViewRef = useRef(null);
  const windowDimensions = useWindowDimensions();
  const bannerWidth = windowDimensions.width - 33.5;

  // Función para cambiar al siguiente banner
  const goToNextBanner = () => {
    const nextIndex = (activeIndex + 1) % bannerData.length;
    setActiveIndex(nextIndex);
    scrollViewRef.current?.scrollTo({
      x: nextIndex * windowDimensions.width,
      animated: true,
    });
  };

  // Efecto para cambiar automáticamente cada 5 segundos
  useEffect(() => {
    const interval = setInterval(goToNextBanner, 5000);
    return () => clearInterval(interval); // Limpia el intervalo al desmontar
  }, [activeIndex]);

  const handleScroll = (event) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / windowDimensions.width);
    setActiveIndex(index);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {bannerData.map((banner) => (
          <View key={banner.id} style={[styles.bannerContainer]}>
            <View style={[styles.banner, { width: bannerWidth }]}>
              <View style={styles.textContainer}>
                <StyledText
                  color="primary"
                  size="medium"
                  font="extrabold"
                  style={{ marginBottom: 4}}
                >
                  {banner.title}
                </StyledText>
                <StyledText
                  size="subtitle"
                  font="semibold"
                  style={{ marginBottom: 10, lineHeight: 18, width: 270
                   }}
                >
                  {banner.description}
                </StyledText>
                <TouchableOpacity style={styles.button}>
                  <StyledText color="white" size="subtitle" font="bold">
                    {banner.buttonText}
                  </StyledText>
                </TouchableOpacity>
              </View>
              <Image source={banner.image} style={styles.image} />
            </View>
          </View>
        ))}
      </ScrollView>
      <View style={styles.pagination}>
        {bannerData.map((_, index) => (
          <View
            key={index}
            style={[
              styles.paginationDot,
              index === activeIndex && styles.paginationDotActive,
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  bannerContainer: {
    paddingHorizontal: 17,
    paddingVertical: 8,
  },
  banner: {
    flexDirection: "row",
    backgroundColor: "white",
    borderRadius: 10,
    boxShadow: "0px 2px 12px rgba(0, 0, 0, 0.15)",
    //elevation: 10,
    marginBottom: 8,
    height: 130,
    alignItems: "space-between",
  },
  image: {
    width: 86,
    height: 130,
  },
  textContainer: {
    flex: 1,
    padding: 14,
  },
  button: {
    backgroundColor: COLORS.blue,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: -6,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#D1D1D1",
    marginHorizontal: 4,
  },
  paginationDotActive: {
    backgroundColor: COLORS.orange,
    width: 8,
    height: 8,
    borderRadius: 6,
  },
});
