import React from "react";
import { StyleSheet, ScrollView, Text } from "react-native";

export default function Separator() {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      scrollEnabled={false}
    >
      <Text style={styles.separator}>
        -------------------------------------------------------------------------------
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  separator: {
    color: "#cececebb",
    marginTop: 14,
    fontSize: 16,
    fontFamily: "roboto-regular",
    letterSpacing: 1,
    marginLeft: -20,
  },
});
