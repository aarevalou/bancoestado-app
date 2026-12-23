import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  Image,
  Pressable,
} from "react-native";
import { useRef, useState } from "react";
import { GLOBAL } from "../../styles";
import StyledText from "../common/StyledText";
import { useNavigation } from "@react-navigation/native";

const SERVICE_ITEM_WIDTH = 101;

const servicesData = [
  {
    id: "1",
    title: "Ahorro a tu medida",
    image: require("../../../assets/images/home_view/icons/service3.png"),
  },
  {
    id: "2",
    title: "Pagar Servicios",
    image: require("../../../assets/images/home_view/icons/service4.png"),
  },
  {
    id: "3",
    title: "Pagar productos",
    image: require("../../../assets/images/home_view/icons/service10.png"),
  },
  {
    id: "4",
    title: "Enviar dinero al extranjero",
    image: require("../../../assets/images/home_view/icons/service11.png"),
  },
  {
    id: "5",
    title: "Seguros",
    image: require("../../../assets/images/home_view/icons/service5.png"),
  },
  {
    id: "6",
    title: "Beneficios",
    image: require("../../../assets/images/home_view/icons/service6.png"),
  },
  {
    id: "7",
    title: "Mis documentos",
    image: require("../../../assets/images/home_view/icons/service8.png"),
  },
  {
    id: "8",
    title: "Productos disponibles para retiro",
    image: require("../../../assets/images/home_view/icons/service9.png"),
  },
];
export default function ServicesGrid() {
  const navigation = useNavigation();
  const scrollViewRef = useRef(null);
  const scrollOffsetRef = useRef(0);
  const [scrollOffset, setScrollOffset] = useState(0);
  const [contentWidth, setContentWidth] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(0);
  const maxScrollOffset = Math.max(0, contentWidth - viewportWidth);
  const canScrollLeft = scrollOffset > 1;
  const canScrollRight = scrollOffset < maxScrollOffset - 1;

  const goToScreen = (screen) => {
    navigation.navigate(screen);
  };

  const scrollServices = (direction) => {
    const visibleItems = Math.max(3, Math.ceil(viewportWidth / SERVICE_ITEM_WIDTH));
    const nextOffset = Math.max(
      0,
      Math.min(
        maxScrollOffset,
        scrollOffsetRef.current + direction * visibleItems * SERVICE_ITEM_WIDTH,
      ),
    );

    scrollViewRef.current?.scrollTo({ x: nextOffset, animated: true });
  };

  return (
    <View style={{ paddingTop: 16, }}>
      <StyledText size="medium2" font="semibold" style={{ marginLeft: 17 }}>
        ¿Qué necesitas hacer?
      </StyledText>
      <View style={styles.servicesRow}>
        <ScrollView
          ref={scrollViewRef}
          horizontal
          nestedScrollEnabled
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.servicesGridScroll}
          onLayout={(event) => setViewportWidth(event.nativeEvent.layout.width)}
          onContentSizeChange={(width) => setContentWidth(width)}
          onScroll={(event) => {
            const offset = event.nativeEvent.contentOffset.x;
            scrollOffsetRef.current = offset;
            setScrollOffset(offset);
          }}
          scrollEventThrottle={16}
        >
          {servicesData.map((service, index) => (
            <Pressable
              key={service.id}
              style={index < servicesData.length - 1 && styles.serviceItem}
              onPress={() => goToScreen("Biometric")}
            >
              <View style={styles.card}>
                <Image
                  source={service.image}
                  style={styles.logo}
                  resizeMode="contain"
                />
                <StyledText
                  color="primary"
                  size="subtitle"
                  font="regular"
                  style={styles.cardText}
                  numberOfLines={2}
                >
                  {service.title}
                </StyledText>
              </View>
            </Pressable>
          ))}
        </ScrollView>
        {canScrollLeft && (
          <Pressable
            style={[styles.arrowButton, styles.leftArrowButton]}
            onPress={() => scrollServices(-1)}
            accessibilityRole="button"
            accessibilityLabel="Ver servicios anteriores"
            hitSlop={8}
          >
            <Image
              source={require("../../../assets/images/common/buttons/next.png")}
              style={[styles.arrow, styles.leftArrow]}
              resizeMode="contain"
            />
          </Pressable>
        )}
        {canScrollRight && (
          <Pressable
            style={[styles.arrowButton, styles.rightArrowButton]}
            onPress={() => scrollServices(1)}
            accessibilityRole="button"
            accessibilityLabel="Ver más servicios"
            hitSlop={8}
          >
            <Image
              source={require("../../../assets/images/common/buttons/next.png")}
              style={styles.arrow}
              resizeMode="contain"
            />
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  servicesGridScroll: {
    marginTop: 2,
    paddingBottom: 10,
  },
  servicesRow: {
    marginHorizontal: 16,
    position: "relative",
  },
  serviceItem: {
    marginRight: 16,
  },
  arrowButton: {
    position: "absolute",
    top: 0,
    bottom: 0,
    zIndex: 1,
    justifyContent: "center",
  },
  leftArrowButton: {
    left: 0,
  },
  rightArrowButton: {
    right: 0,
  },
  arrow: {
    width: 28,
    height: 28,
  },
  leftArrow: {
    transform: [{ scaleX: -1 }],
  },
  logo: {
    width: 34,
    height: 34,
    marginBottom: 0,
  },
  card: {
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 12,
    marginHorizontal: 0,
    backgroundColor: "white",
    borderRadius: 8,
    boxShadow: "0px 2px 12px rgba(0, 0, 0, 0.15)",
    //elevation: 10,
    marginTop: 10,
    marginBottom: 10,
    width: 85,
    height: 115,
  },
  cardTextContainer: {
    height: 34, // Ajusta según el número de líneas que esperas (por ejemplo, 2 líneas de 16-18px)
    justifyContent: "flex-end",
    marginBottom: 20,
  },

  cardText: {
    lineHeight: 16,
    textAlign: "center",
    marginTop: 12, // espacio entre ícono y texto
    marginBottom: 14, // espacio inferior
    maxHeight: 32, // máximo 2 líneas
  },
});
