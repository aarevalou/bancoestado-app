import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import StyledText from "../common/StyledText";

const PIGCard = () => {
  return (
    <View>
      <StyledText size="normal" font="regular" style={{ marginLeft: 17 }}>
        Tus ahorros
      </StyledText>
      <View style={styles.card}>
        <Image
          source={require("../../../assets/images/home_view/icons/pig.png")}
          style={{ width: 45 }}
          resizeMode="contain"
        />
        <View style={{ flex: 1, gap: 5, marginLeft: 24 }}>
          <StyledText
            color="primary"
            size="medium"
            font="regular"
            style={{ marginTop: 5 }}
          >
            Comienza a ahorrar hoy
          </StyledText>
          <StyledText color="primary" size="medium" font="bold">
            Abre tu cuenta aquí
          </StyledText>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingLeft: 30,
    paddingVertical: 35,
    marginHorizontal: 16,
    backgroundColor: "white",
    borderRadius: 10,
    boxShadow: "0px 2px 12px rgba(0, 0, 0, 0.15)",
    //elevation: 10,
    marginTop: 10,
    marginBottom: 15,
    height: 95,
  },
});

export default PIGCard;
