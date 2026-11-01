import React from "react";
import { TouchableOpacity, View, StyleSheet, Pressable } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import StyledText from "../../components/common/StyledText";
import { COLORS } from "../../styles";

const ContactItem = ({ nombre, banco, cuenta, color = "primary" }) => {
  const obtenerIniciales = (nombreCompleto) => {
    const partes = nombreCompleto.split(" ");
    return partes.length > 1
      ? `${partes[0][0]}${partes[1][0]}`.toUpperCase()
      : partes[0][0].toUpperCase();
  };

  const obtenerPrimerNombre = (nombreCompleto) => {
    return nombreCompleto.split(" ")[0];
  };

  const avatarColors = {
    primary: "#FFE4CC",
    secondary: "#FF0000",
  };

  return (
    <Pressable style={styles.contactItem}>
      <View
        style={[
          styles.contactAvatar,
          { backgroundColor: avatarColors[color] || avatarColors.primary },
        ]}
      >
        <StyledText color="red2" size="subtitle" font="bold">
          {obtenerIniciales(nombre)}
        </StyledText>
      </View>
      <View style={styles.contactInfo}>
        <StyledText color="soft2" size="medium" font="bold">
          {nombre}
        </StyledText>

        <View style={styles.bankInfo}>
          <StyledText color="soft2" size="normal" font="bold">
            {obtenerPrimerNombre(nombre)}
          </StyledText>
          <StyledText color="soft2" size="normal" font="number-regular">
            {banco}
          </StyledText>
          <StyledText color="soft2" size="normal" font="number-regular">
            {cuenta}
          </StyledText>
        </View>
        <View style={styles.separator} />
      </View>
      <TouchableOpacity>
        <MaterialIcons name="more-vert" size={24} color={COLORS.blue} style={{ marginRight: 20}}/>
      </TouchableOpacity>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  contactItem: {
    flexDirection: "row",
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  contactAvatar: {
    width: 30,
    height: 30,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  contactInfo: {
    marginTop: 5,
    flex: 1,
  },
  bankInfo: {
    marginTop: 20,
    marginBottom: 8,
    gap: 2,
    alignItems: "flex-start",
  },
  separator: {
    marginTop: 10,
    height: 1,
    marginLeft: -45,
    marginRight: -45,
    backgroundColor: "#C3C7CE",
  },
});

export default ContactItem;
