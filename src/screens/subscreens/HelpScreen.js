import React from "react";
import { View, ScrollView, StyleSheet, Image, Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { MaterialIcons } from "@expo/vector-icons";
import StyledText from "../../components/common/StyledText";
import { COLORS } from "../../styles";

export default function HelpScreen() {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <MaterialIcons name="arrow-back" size={22} color={COLORS.primary} />
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={styles.container}>
        <Image
          source={require("../../../assets/images/help_view/backgrounds/pato1.png")}
          style={styles.duckImage}
          resizeMode="contain"
        />

        <View style={{ padding: 25 }}>
          <StyledText font="extrabold" size="menu" style={styles.title}>
            Conoce y familiarízate con los accesos de la app
          </StyledText>
          <View style={styles.section}>
            <Image
              style={styles.sectionIcon}
              source={require("../../../assets/images/help_view/icons/icon1.png")}
            ></Image>
            <StyledText font="bold">Inicio</StyledText>
          </View>
          <StyledText font="regular" style={styles.paragraph}>
            Encontrarás tus{" "}
            <StyledText font="bold">Cuentas, Tarjetas</StyledText> y{" "}
            <StyledText font="bold">Cuentas de Ahorros</StyledText>. Además,
            descubre funcionalidades adicionales en la sección{" "}
            <StyledText font="bold">¿Qué necesitas?</StyledText>, diseñadas para
            facilitar tus operaciones diarias.
          </StyledText>

          <View style={styles.divider} />

          <View style={styles.section}>
            <Image
              style={styles.sectionIcon}
              source={require("../../../assets/images/help_view/icons/icon2.png")}
            ></Image>
            <StyledText font="bold">Transferencias</StyledText>
          </View>
          <StyledText font="regular" style={styles.paragraph}>
            La clave para mover tu dinero con facilidad. Al pulsar Transferir en
            el menú inferior, accedes a dos opciones:{" "}
            <StyledText font="bold">Transferencia a Terceros</StyledText> para
            enviar dinero a amigos o familiares, y{" "}
            <StyledText font="bold">Transferencia entre Mis Cuentas</StyledText>{" "}
            para gestionar tus fondos de manera eficiente.
          </StyledText>

          <View style={styles.divider} />

          <View style={styles.section}>
            <Image
              style={styles.sectionIcon}
              source={require("../../../assets/images/help_view/icons/icon3.png")}
            ></Image>
            <StyledText font="bold">Seguridad</StyledText>
          </View>
          <StyledText font="regular" style={styles.paragraph}>
            Tu tranquilidad es nuestra prioridad. En la sección de Seguridad,
            maneja emergencias como el{" "}
            <StyledText font="bold">Bloqueo de Tarjetas</StyledText>, cambios de
            claves para tarjetas y la app, además de opciones como{" "}
            <StyledText font="bold">configurar tu clave BE Pass</StyledText> y
            actualizar tus datos de seguridad.
          </StyledText>

          <View style={styles.divider} />

          <View style={styles.section}>
            <Image
              style={styles.sectionIcon}
              source={require("../../../assets/images/help_view/icons/icon4.png")}
            ></Image>
            <StyledText font="bold">Más</StyledText>
          </View>
          <StyledText font="regular" style={styles.paragraph}>
            Aquí encuentras una variedad de servicios para satisfacer tus
            necesidades financieras, desde{" "}
            <StyledText font="bold">PagoRUT</StyledText> hasta{" "}
            <StyledText font="bold">Envío de Dinero al Extranjero</StyledText>,
            pasando por{" "}
            <StyledText font="bold">
              Abrir Cuentas, Inversiones, Seguros
            </StyledText>{" "}
            y más. También, opciones útiles como{" "}
            <StyledText font="bold">Configuración de BE Pay</StyledText> y{" "}
            <StyledText font="bold">Pasaje QR</StyledText>.
          </StyledText>

          <View style={styles.divider} />

          {/* Sección Menú Opciones */}
          <View style={styles.section}>
            <Image
              style={styles.sectionIcon}
              source={require("../../../assets/images/help_view/icons/icon5.png")}
            ></Image>
            <StyledText font="bold">Menú opciones</StyledText>
          </View>
          <StyledText font="regular" style={styles.paragraph}>
            En el menú opciones, accede a configuraciones para personalizar tu
            experiencia.{" "}
            <StyledText font="bold">
              Activa/desactiva la autenticación con huella o Face ID
            </StyledText>
            , explora la sección{" "}
            <StyledText font="bold">Conoce tu app</StyledText>, accede a la red
            de atención, <StyledText font="bold">oculta saldos</StyledText> y
            cierra sesión fácilmente.
          </StyledText>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F8F9FA", // Fondo plomo
  },
  header: {
    backgroundColor: "#ffffff", // Fondo blanco en el header
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 5,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  backArrow: {
    fontSize: 24,
    color: "#000",
  },
  duckImage: {
    width: "100%",
    height: 160,
    alignSelf: "center",
    marginBottom: 10,
    marginTop: 10,
  },
  title: {
    textAlign: "center",
    marginBottom: 30,
  },
  section: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  sectionIcon: {
    width: 20,
    height: 20,
    marginRight: 8,
    marginTop: -4,
  },
  paragraph: {
    marginBottom: 15,
    lineHeight: 22,
  },
  divider: {
    height: 1,
    backgroundColor: "#ddd",
    marginVertical: 20,
  },
  backButton: {
    marginTop: 10,
    marginLeft: 10,
  },
});
