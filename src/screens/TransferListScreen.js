import React, { useEffect } from "react";
import {
  View,
  Image,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Pressable,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { NavigationContainer } from "@react-navigation/native";
import StyledText from "../components/common/StyledText";
import ContactItem from "../components/transfer/ContactItem";
import TitleHeader from "../components/common/TitleHeader";
import { COLORS, FONT_SIZES } from "../styles";
import BlueButton from "../components/transfer/BlueButton";

export default function TransferListScreen({ navigation }) {
  /*useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace("EnterRUT");
    }, 2000);

    return () => clearTimeout(timer);
  }, []);
  */

  return (
    <SafeAreaView style={styles.container}>
      <TitleHeader title="Transferir" />
      <View style={styles.options}>
        <Pressable
          style={styles.btn}
          onPress={() => navigation.navigate("EnterRUT")}
        >
          <Image
            source={require("../../assets/images/transfer_view/icons/newclient.png")}
            style={styles.btnIcon}
          />
          <StyledText
            color="blue"
            size="normal"
            font="bold"
            style={{ width: 100, lineHeight: 18 }}
          >
            Nuevo destinatario
          </StyledText>
        </Pressable>
        <Pressable style={styles.btn}>
          <Image
            source={require("../../assets/images/transfer_view/icons/products.png")}
            style={styles.btnIcon}
          />
          <StyledText
            color="blue"
            size="normal"
            font="bold"
            style={{ width: 100, lineHeight: 18 }}
          >
            Entre mis cuentas
          </StyledText>
        </Pressable>
      </View>
      <StyledText
        color="primary"
        size="medium"
        font="extrabold"
        style={{ marginBottom: -8, paddingLeft: 15 }}
      >
        ¿A quién le quieres transferir?
      </StyledText>
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar por nombre, alias o RUT"
            placeholderTextColor={COLORS.secondary}
          />
          <Image
            source={require("../../assets/images/transfer_view/buttons/search-bar.png")}
            style={styles.search}
          />
        </View>
      </View>
      <View
        style={{
          flexDirection: "row",
          gap: 6,
          alignItems: "stretch",
          justifyContent: "space-between",
          marginHorizontal: 12,
        }}
      >
        <BlueButton
          title="Favoritos"
          style={{ flex: 1, margin: 5 }}
        ></BlueButton>
        <BlueButton
          title="Guardados"
          enabled
          style={{ flex: 1, margin: 5 }}
        ></BlueButton>
        <BlueButton
          title="Del celular"
          style={{ flex: 1, margin: 5 }}
        ></BlueButton>
      </View>

      <ScrollView style={styles.content}>
        <View>
          <StyledText
            color="primary"
            size="title"
            font="regular"
            style={styles.letterHeader}
          >
            A
          </StyledText>
          <View style={styles.separator} />
          <ContactItem
            nombre="Abraham Bernabe Munoz"
            banco="BancoEstado"
            cuenta="CuentaRUT 20707539"
          />
          <ContactItem
            nombre="Adela Elisabeth Rubilar"
            banco="BancoEstado"
            cuenta="CuentaRUT 20964277k"
          />
          <ContactItem
            nombre="Airflow Agencia Digital"
            banco="Banco De Credito E Inversiones"
            cuenta="Chequera Electrónica 777020669584"
          />
          <ContactItem
            nombre="Alex Mauuricio Sagredo"
            banco="BancoEstado"
            cuenta="CuentaRUT 139650921"
          />
          <StyledText
            color="blue"
            size="title"
            font="regular"
            style={styles.letterHeader}
          >
            B
          </StyledText>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderBottomColor: "#eee",
    borderColor: COLORS.black,
  },
  search: {
    width: 19,
    height: 19,
    objectFit: "contain",
    paddingLeft: 10,
    marginRight: 15,
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 5,
    borderColor: COLORS.soft2,
    borderWidth: 1,
    paddingHorizontal: 3,
    paddingVertical: 2,
    marginRight: 2,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    marginLeft: 10,
    borderWidth: 0,
    fontSize: FONT_SIZES.medium,
  },
  content: {
    flex: 1,
  },
  btn: {
    flex: 1,
    backgroundColor: "#FFF",
    flexDirection: "row",
    padding: 10,
    gap: 10,
    borderRadius: 8,
    elevation: 10,
    height: 60,
  },
  btnIcon: {
    width: 31,
    height: 31,
    objectFit: "contain",
  },
  syncSection: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#eee",
    padding: 20,
    marginVertical: 10,
  },
  syncInfo: {
    flex: 1,
  },
  syncTitle: {
    fontSize: 18,
    color: "#333",
    marginBottom: 5,
  },
  syncSubtitle: {
    marginTop: 5,
    marginRight: 5,
  },
  syncButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },
  sectionTitle: {
    marginVertical: 10,
    paddingHorizontal: 20,
    marginBottom: -5,
  },
  letterHeader: {
    marginBottom: 2,
    paddingLeft: 20,
  },
  contactName: {
    fontSize: 16,
    color: "#333",
    marginBottom: 5,
  },
  contactAlias: {
    fontSize: 14,
    color: "#666",
    marginRight: 10,
  },
  fab: {
    position: "absolute",
    height: 70,
    width: 70,
    right: 25,
    bottom: 20,
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
  },
  separator: {
    marginBottom: 8,
    height: 1,
    marginLeft: 18,
    marginRight: 18,
    backgroundColor: "#C3C7CE",
  },
  options: {
    backgroundColor: "#EBEDF7",
    flexDirection: "row",
    alignContent: "center",
    alignItems: "center",
    padding: 20,
    gap: 20,
    marginBottom: 25,
  },
});
