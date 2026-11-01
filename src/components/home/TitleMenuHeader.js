import React from "react";
import { StyleSheet, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialIcons } from "@expo/vector-icons";
import StyledText from "../common/StyledText";
import { useNavigation } from "@react-navigation/native";

export default function TitlemenuHeader({ 
  title, 
  showBack = false, 
  padding = 17,            // Nuevo: Padding personalizable
  size = "menu",          // Nuevo: Tamaño de texto
  gradientColors = ["#FF8E00", "#FF4500"] // Nuevo: Colores del gradiente
}) {
  const navigation = useNavigation();

  return (
    <LinearGradient
      colors={gradientColors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      // Combinamos el estilo base con el padding dinámico
      style={[styles.header, { padding }]}
    >
      {showBack && (
        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <MaterialIcons name="arrow-back" size={22} color="white" />
        </Pressable>
      )}
      <StyledText color="white" size={size} font="number-bold">
        {title}
      </StyledText>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  header: {
    // Eliminamos el padding de aquí para que mande la prop
    flexDirection: "row",
    alignItems: "center",
  },
  backButton: {
    marginRight: 15,
  },
});