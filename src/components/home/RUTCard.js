import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import StyledText from "../common/StyledText";

const RUTCard = () => {
  return (
    <View>
      <StyledText size='medium2' font='semibold' color='primary' style={{marginLeft: 17, marginTop: 5}}>Tus tarjetas</StyledText>
      <View style={styles.card}>
        <View style={{flex: 1}}>
          <StyledText color="primary" size="medium" font="bold">Tarjeta CuentaRUT</StyledText>
          <StyledText color="primary" size="medium" font="number-regular" style={{marginTop: 5}}>**** **** **** 3529</StyledText>
        </View>
        <Image
          source={require('../../../assets/images/home_view/icons/visa.png')}
          style={{width: 50, marginTop: -20}}
          resizeMode="contain" 
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingLeft: 16,
    paddingVertical: 16,
    marginHorizontal: 16,
    backgroundColor: "white",
    borderRadius: 10,
    boxShadow: "0px 2px 12px rgba(0, 0, 0, 0.15)",
    //elevation: 10,
    marginTop: 10,
    marginBottom: 15,
    height: 96
  }
});

export default RUTCard;
