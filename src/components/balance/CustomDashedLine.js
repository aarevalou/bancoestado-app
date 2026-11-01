import React from "react";
import { View } from "react-native";

export default function CustomDashedLine() {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        marginTop: 15,
        marginBottom: 4,
        marginHorizontal: -10,
      }}
    >
      {Array.from({ length: 50 }).map((_, index) => (
        <View
          key={index}
          style={{
            width: 8, // largo del trazo
            height: 2, // grosor del trazo
            backgroundColor: "#E8ECF0",
            marginRight: 5, // espacio entre trazos
            borderRadius: 1, // opcional para bordes rsedondeados
          }}
        />
      ))}
    </View>
  );
}
