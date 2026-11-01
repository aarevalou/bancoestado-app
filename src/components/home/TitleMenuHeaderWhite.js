import React from "react";
import { StyleSheet, Pressable, View } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import StyledText from "../common/StyledText";
import { useNavigation } from "@react-navigation/native";
import { COLORS } from "../../styles";

export default function TitlemenuHeader({ 
  title, 
  showBack = false, 
  padding = 17,            // Nuevo: Padding personalizable
  size = "menu",          // Nuevo: Tamaño de texto
}) {
  const navigation = useNavigation();

  return (
    <View style={[styles.header, { padding }]}>
      {showBack && (
        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <MaterialIcons name="arrow-back" size={22} color={COLORS.blue} />
        </Pressable>
      )}
      <StyledText color="primary" size={size} font="number-bold">
        {title}
      </StyledText>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
  backButton: {
    marginRight: 15,
  },
});