import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, Pressable } from "react-native";

export default function FullScreenOverlay({ fadeOverlay }) {
  const overlayAnim = useRef(new Animated.Value(0)).current; // Controla la opacidad

  useEffect(() => {
    Animated.timing(overlayAnim, {
      toValue: fadeOverlay ? 0.5 : 0, // Si fadeOverlay es true, opacidad será 0.5 (oscuro), si es false será 0
      duration: 300, // Duración de la animación
      useNativeDriver: true,
    }).start();
  }, [fadeOverlay]); // Solo se activa cuando fadeOverlay cambia

  return (
    <Animated.View style={[styles.overlay, { opacity: overlayAnim }]}>
      <Pressable style={styles.touchableArea} onPress={() => console.log('Cerrar overlay')} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)", // Oscurece todo
    zIndex: 9, // Asegura que esté por encima de otros elementos
  },
  touchableArea: {
    flex: 1, // Permite cerrar tocando cualquier parte de la pantalla
  },
});
