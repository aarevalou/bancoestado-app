import React, { useState, useEffect, useRef } from "react";
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
  Modal,
  Pressable,
  Dimensions,
  Animated,
} from "react-native";
import Checkbox from "expo-checkbox";
import { Picker } from "@react-native-picker/picker";
import StyledText from "../components/common/StyledText";
import TitleHeader from "../components/common/TitleHeader";
import { useNavigation, useRoute } from "@react-navigation/native";
import { COLORS, FONT_SIZES, FONT_WEIGHTS } from "../styles";
import { simulateLoading } from "../utils/utils";

const { height } = Dimensions.get("window");

export default function CartolaScreen() {
  const [selectedYear, setSelectedYear] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState(null);
  const [selectedCartolas, setSelectedCartolas] = useState([]);

  const [yearModal, setYearModal] = useState(false);
  const [monthModal, setMonthModal] = useState(false);

  const bottomAnim = useRef(new Animated.Value(0)).current;

  const cartolas = [
    { id: "000004", from: "18 Feb. 2026", to: "11 Mar. 2026" },
    { id: "000003", from: "05 Feb. 2026", to: "17 Feb. 2026" },
    { id: "000002", from: "22 Ene. 2026", to: "05 Feb. 2026" },
    { id: "000001", from: "02 Ene. 2026", to: "22 Ene. 2026" },
    { id: "000027", from: "30 Dic. 2025", to: "30 Dic. 2025" },
  ];

  const years = ["2026", "2025", "2024", "2023", "2022", "2021"];

  const months = [
    { label: "Enero", value: "01" },
    { label: "Febrero", value: "02" },
    { label: "Marzo", value: "03" },
    { label: "Abril", value: "04" },
    { label: "Mayo", value: "05" },
    { label: "Junio", value: "06" },
    { label: "Julio", value: "07" },
    { label: "Agosto", value: "08" },
    { label: "Septiembre", value: "09" },
    { label: "Octubre", value: "10" },
    { label: "Noviembre", value: "11" },
    { label: "Diciembre", value: "12" },
  ];

  const toggleCartola = (id) => {
    setSelectedCartolas((prev) =>
      prev.includes(id)
        ? prev.filter((c) => c !== id)
        : prev.length < 6
          ? [...prev, id]
          : prev,
    );
  };

  const canSearch = selectedYear || selectedMonth;

  // Animación del menú inferior
  useEffect(() => {
    if (selectedCartolas.length > 0) {
      Animated.timing(bottomAnim, {
        toValue: 1,
        duration: 220,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(bottomAnim, {
        toValue: 0,
        duration: 220,
        useNativeDriver: true,
      }).start();
    }
  }, [selectedCartolas]);

  const translateY = bottomAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [height * 0.2, 0],
  });

  const navigation = useNavigation();
  const route = useRoute();

  const handleContinue = () => {
    setTimeout(() => {
      simulateLoading(
        navigation,
        route,
        "CartolaSended",
        {},
        {
          firstDelay: 3000,
          returnDelay: 0,
          secondDelay: 0,
        },
      );
    }, 0);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <TitleHeader title="Cartolas" />

      <StyledText
        color="primary"
        size="medium2"
        font="bold"
        style={styles.subtitle}
      >
        Puedes seleccionar hasta 6 cartolas y recibirlas en tu correo
      </StyledText>

      <View style={styles.container}>
        {/* Filtros */}
        <View style={styles.filters}>
          {/* Año */}
          <View style={styles.pickerWrapper}>
            <StyledText
              color="primary"
              size="medium"
              font="bold"
              style={{ marginBottom: 4 }}
            >
              Filtrar por año
            </StyledText>

            {/* PICKER FALSO (solo diseño) */}
            <View style={styles.fakePicker}>
              <Text
                style={[
                  styles.fakePickerText,
                  !selectedYear && styles.fakePickerPlaceholder,
                ]}
              >
                {selectedYear ? selectedYear : "Selecciona un a..."}
              </Text>

              <Image
                source={require("../../assets/images/common/buttons/arrow3.png")}
                style={styles.arrow}
              />
            </View>

            {/* PICKER REAL NATIVO (invisible encima) */}
            <Picker
              selectedValue={selectedYear}
              onValueChange={(val) => setSelectedYear(val)}
              mode="dropdown"
              style={styles.nativePickerOverlay}
            >
              <Picker.Item label="Selecciona un año" value={null} />
              <Picker.Item label="2026" value="2026" />
              <Picker.Item label="2025" value="2025" />
              <Picker.Item label="2024" value="2024" />
              <Picker.Item label="2023" value="2023" />
              <Picker.Item label="2022" value="2022" />
              <Picker.Item label="2021" value="2021" />
            </Picker>
          </View>

          {/* Mes */}
          <View style={styles.pickerWrapper}>
            <StyledText
              color="primary"
              size="medium"
              font="bold"
              style={{ marginBottom: 4 }}
            >
              Filtrar por mes
            </StyledText>

            {/* PICKER FALSO */}
            <View style={styles.fakePicker}>
              <Text
                style={[
                  styles.fakePickerText,
                  !selectedMonth && styles.fakePickerPlaceholder,
                ]}
              >
                {selectedMonth ? selectedMonth : "Selecciona un ..."}
              </Text>

              <Image
                source={require("../../assets/images/common/buttons/arrow3.png")}
                style={styles.arrow}
              />
            </View>

            {/* PICKER REAL NATIVO */}
            <Picker
              selectedValue={selectedMonth}
              onValueChange={(val) => setSelectedMonth(val)}
              mode="dropdown"
              style={styles.nativePickerOverlay}
            >
              <Picker.Item label="Selecciona un mes" value={null} />
              <Picker.Item label="Enero" value="Enero" />
              <Picker.Item label="Febrero" value="Febrero" />
              <Picker.Item label="Marzo" value="Marzo" />
              <Picker.Item label="Abril" value="Abril" />
              <Picker.Item label="Mayo" value="Mayo" />
              <Picker.Item label="Junio" value="Junio" />
              <Picker.Item label="Julio" value="Julio" />
              <Picker.Item label="Agosto" value="Agosto" />
              <Picker.Item label="Septiembre" value="Septiembre" />
              <Picker.Item label="Octubre" value="Octubre" />
              <Picker.Item label="Noviembre" value="Noviembre" />
              <Picker.Item label="Diciembre" value="Diciembre" />
            </Picker>
          </View>
        </View>

        {/* Botón Buscar */}
        <TouchableOpacity
          style={[
            styles.searchBtn,
            {
              backgroundColor: canSearch ? COLORS.blue : "#eee",
            },
          ]}
          disabled={!canSearch}
        >
          <Text
            style={{
              color: canSearch ? "#fff" : "#999",
              textAlign: "center",
              fontSize: FONT_SIZES.medium,
              fontWeight: FONT_WEIGHTS.bold,
            }}
          >
            Buscar
          </Text>
        </TouchableOpacity>

        {/* Cartolas */}
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: 120 }}
        >
          {cartolas.map((c) => {
            const isSelected = selectedCartolas.includes(c.id);

            return (
              <TouchableOpacity
                key={c.id}
                style={[
                  styles.card,
                  isSelected && {
                    borderColor: COLORS.blue,
                    borderWidth: 1,
                    backgroundColor: "#ebeff5ff",
                  },
                ]}
                onPress={() => toggleCartola(c.id)}
                activeOpacity={0.8}
              >
                <Checkbox
                  value={isSelected}
                  onValueChange={() => toggleCartola(c.id)}
                  color={isSelected ? COLORS.blue : COLORS.gray}
                  style={{
                    transform: [{ scale: 1.15 }],
                  }}
                />

                <View style={{ marginLeft: 12 }}>
                  <StyledText
                    color="primary"
                    size="title"
                    font="number-extrabold"
                  >
                    N° cartola {c.id}
                  </StyledText>

                  <StyledText
                    color="black"
                    size="medium"
                    font="number-regular"
                    style={{ marginTop: 10 }}
                  >
                    Del {c.from} al {c.to}
                  </StyledText>
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* MENÚ INFERIOR */}
      {selectedCartolas.length > 0 && (
        <Animated.View
          style={[
            styles.bottomPanel,
            {
              transform: [{ translateY }],
            },
          ]}
        >
          <StyledText
            color="primary"
            size="medium2"
            font="bold"
            style={{ textAlign: "center", marginBottom: 16, lineHeight: 22 }}
          >
            Se enviará {selectedCartolas.length} cartola(s) a tu correo
            {"\n"}a.a****"@ufromail.cl
          </StyledText>

          <TouchableOpacity
            onPress={handleContinue}
            style={[styles.searchBtn, { backgroundColor: COLORS.blue }]}
          >
            <Text
              style={{
                color: "#fff",
                textAlign: "center",
                fontSize: FONT_SIZES.medium2,
                fontFamily: "bold",
              }}
            >
              Enviar cartola por correo
            </Text>
          </TouchableOpacity>
        </Animated.View>
      )}

      {/* MODAL AÑO */}
      <Modal visible={yearModal} animationType="slide">
        <View style={styles.modalContainer}>
          <TitleHeader title="Selecciona un año" />

          {years.map((y) => (
            <Pressable
              key={y}
              style={styles.modalOption}
              onPress={() => {
                setSelectedYear(y);
                setYearModal(false);
              }}
            >
              <Text style={styles.modalOptionText}>{y}</Text>
            </Pressable>
          ))}
        </View>
      </Modal>

      {/* MODAL MES */}
      <Modal visible={monthModal} animationType="slide">
        <View style={styles.modalContainer}>
          <TitleHeader title="Selecciona un mes" />

          {months.map((m) => (
            <Pressable
              key={m.value}
              style={styles.modalOption}
              onPress={() => {
                setSelectedMonth(m.value);
                setMonthModal(false);
              }}
            >
              <Text style={styles.modalOptionText}>{m.label}</Text>
            </Pressable>
          ))}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingHorizontal: 20 },

  subtitle: {
    marginTop: 14,
    marginBottom: 24,
    paddingHorizontal: 20,
    textAlign: "center",
    lineHeight: 22,
  },

  filters: { flexDirection: "row", gap: 16, marginBottom: 16 },

  pickerWrapper: { flex: 1 },

  fakePicker: {
    borderWidth: 1,
    borderColor: "#C3C7CE",
    borderRadius: 6,
    height: 48,
    justifyContent: "center",
    paddingHorizontal: 12,
    backgroundColor: "#fff",
  },

  fakePickerText: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.extrabold,
    fontWeight: FONT_WEIGHTS.bold,
  },

  fakePickerPlaceholder: {
    color: COLORS.primary,
    fontWeight: FONT_WEIGHTS.extrabold,
    fontSize: FONT_SIZES.title,
  },

  arrow: {
    position: "absolute",
    right: 12,
    top: 21,
    width: 16,
    height: 8,
    tintColor: COLORS.primary,
  },
  nativePickerOverlay: {
    position: "absolute",
    top: 26, // MUY IMPORTANTE (ajusta según tu layout)
    left: 0,
    right: 0,
    height: 55,
    opacity: 0, // invisible
  },

  searchBtn: {
    paddingTop: 8,
    paddingBottom: 12,
    borderRadius: 100,
    marginBottom: 24,
  },

  card: {
    flexDirection: "row",
    width: "100%",
    borderWidth: 2,
    borderColor: COLORS.gray,
    borderRadius: 5,
    padding: 14,
    paddingBottom: 18,
    marginBottom: 16,
    backgroundColor: "#fff",
  },

  bottomPanel: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: height * 0.16,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingTop: 12,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    boxShadow: "0px -5px 10px rgba(0, 0, 0, 0.1)",
  },

  modalContainer: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingTop: 10,
  },

  modalOption: {
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  modalOptionText: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.primary,
  },
});
