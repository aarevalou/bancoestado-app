import React, { useMemo, useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import Ionicons from "@expo/vector-icons/Ionicons";
import StyledText from "../components/common/StyledText";
import { COLORS } from "../styles";

const suggestionArrow = require("../../assets/images/search_view/icons/arrow.png");
const noResultsImage = require("../../assets/images/search_view/icons/not_found.png");
const backArrow = require("../../assets/images/common/icons/back-arrow.png");

const searchOptions = [
  {
    title: "Bloqueo de tarjetas",
    keywords: "bloqueo tarjeta tarjetas bloquear",
    destination: "security",
  },
  {
    title: "Cambio de claves tarjetas",
    keywords: "cambio claves clave tarjetas cambiar",
    destination: "security",
  },
  {
    title: "Cambio de clave Internet",
    keywords: "cambio clave internet contraseña",
    destination: "security",
  },
  {
    title: "Saldos y movimientos",
    keywords: "saldo saldos movimiento movimientos cuenta",
    destination: "Balance",
  },
  {
    title: "Cartolas",
    keywords: "cartola cartolas estado cuenta",
    destination: "Cartola",
  },
  {
    title: "Transferencias",
    keywords: "transferir transferencia transferencias destinatario",
    destination: "TransferList",
  },
];

export default function SearchScreen() {
  const navigation = useNavigation();
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLocaleLowerCase("es-CL");
  const filteredOptions = useMemo(() => {
    if (!normalizedQuery) return searchOptions.slice(0, 3);
    return searchOptions.filter((option) =>
      `${option.title} ${option.keywords}`
        .toLocaleLowerCase("es-CL")
        .includes(normalizedQuery),
    );
  }, [normalizedQuery]);

  const openOption = (option) => {
    if (option.destination === "security") {
      navigation.navigate("Main", { activeView: "security" });
      return;
    }
    navigation.navigate(option.destination);
  };

  const submitSearch = () => {
    if (filteredOptions.length === 1) openOption(filteredOptions[0]);
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Pressable
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
          accessibilityLabel="Volver"
          hitSlop={10}
          style={styles.backButton}
        >
          <Image source={backArrow} style={styles.backIcon} resizeMode="contain" />
        </Pressable>
        <StyledText color="primary" size="menu2" font="bold" style={styles.headerTitle}>
          ¿Qué necesitas buscar?
        </StyledText>
        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.searchBox}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={submitSearch}
          placeholder="Buscar..."
          placeholderTextColor="#777B83"
          returnKeyType="search"
          style={styles.searchInput}
          accessibilityLabel="Buscar secciones y consultas"
        />
        <Pressable
          onPress={submitSearch}
          accessibilityRole="button"
          accessibilityLabel="Buscar"
          hitSlop={8}
          style={styles.searchButton}
        >
          <Ionicons name="search-outline" size={22} color={COLORS.primary} />
        </Pressable>
      </View>

      {filteredOptions.length > 0 ? (
        <ScrollView
          style={styles.results}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <StyledText color="secondary" size="medium2" font="regular" style={styles.sectionTitle}>
            Sugerencias de búsqueda
          </StyledText>
          {filteredOptions.map((option) => (
            <Pressable
              key={option.title}
              onPress={() => openOption(option)}
              style={styles.suggestion}
              accessibilityRole="button"
            >
              <StyledText color="blue" size="menu" font="bold" style={styles.suggestionText}>
                {option.title}
              </StyledText>
              <Image source={suggestionArrow} style={styles.suggestionArrow} resizeMode="contain" />
            </Pressable>
          ))}
        </ScrollView>
      ) : (
        <View style={styles.noResults}>
          <Image source={noResultsImage} style={styles.noResultsImage} resizeMode="contain" />
          <StyledText color="primary" size="mid" font="number-bold" style={styles.noResultsTitle}>
            No encontramos resultados para tu búsqueda
          </StyledText>
          <StyledText color="primary" size="menu" font="number-regular" style={styles.noResultsDescription}>
            Intenta con otras palabras o revisa si hay algún error al escribir.
          </StyledText>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  header: {
    height: 55,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  backButton: {
    width: 30,
    alignItems: "flex-start",
  },
  backIcon: {
    width: 18,
    height: 18,
  },
  headerTitle: {
    flex: 1,
    textAlign: "center",
  },
  headerSpacer: {
    width: 30,
  },
  searchBox: {
    height: 45,
    marginHorizontal: 16,
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#777B83",
    borderRadius: 4,
    flexDirection: "row",
    alignItems: "center",
  },
  searchInput: {
    flex: 1,
    height: "100%",
    paddingHorizontal: 12,
    color: COLORS.primary,
    fontFamily: "number-bold",
    fontSize: 16,
  },
  searchButton: {
    width: 42,
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  results: {
    marginTop: 26,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    marginBottom: 8,
  },
  suggestion: {
    minHeight: 58,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#D3D3D3",
  },
  suggestionText: {
    flex: 1,
    paddingRight: 10,
  },
  suggestionArrow: {
    width: 10,
    height: 20,
  },
  noResults: {
    alignItems: "center",
    paddingHorizontal: 20,
    marginTop: 54,
  },
  noResultsImage: {
    width: 60,
    height: 60,
  },
  noResultsTitle: {
    textAlign: "center",
    marginTop: 22,
  },
  noResultsDescription: {
    textAlign: "center",
    marginTop: 20,
    lineHeight: 25,
  },
});