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
    title: "Compra con confianza",
    description:
      "Sale Seguro Plus te protege ante robo, engaño o extorsión en tus Tarjetas BancoEstado.",
    buttonText: "Cotiza Aquí",
    image: require("../../../assets/images/home_view/icons/bar-ads-7.png"),
  },
  {
    id: "2",
    title: "Realiza tu Registro Facial",
    description:
      "Comienza a autorizar operaciones con tu rostro mediante BE Face.",
    buttonText: "Hazlo aquí",
    image: require("../../../assets/images/home_view/icons/bar-ads-6.png"),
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
                  style={{ marginBottom: 4 }}
                >
                  {banner.title}
                </StyledText>
                <StyledText
                  size="subtitle"
                  font="semibold"
                  style={{ marginBottom: 8 }}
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
    height: 120,
    alignItems: "space-between",
  },
  image: {
    width: 86,
    height: 120,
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
    marginTop: -8,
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
