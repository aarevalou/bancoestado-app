import React from "react";
import { View, StyleSheet, Pressable, Image, ScrollView } from "react-native";
import StyledText from "../../components/common/StyledText";
import { COLORS } from "../../styles";
import TitleMenuHeader from "../../components/home/TitleMenuHeader";
import { useNavigation, useRoute } from "@react-navigation/native";

export default function NotificationListScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { type } = route.params || {};

  const data = [
    { id: "1", date: "25/03/26 12:17" },
    { id: "2", date: "22/03/26 19:49" },
    { id: "3", date: "16/03/26 14:52" },
    { id: "4", date: "09/03/26 21:57" },
    { id: "5", date: "08/03/26 12:19" },
    { id: "6", date: "02/03/26 08:36" },
    { id: "7", date: "28/02/26 19:50" },
    { id: "8", date: "10/02/26 22:30" },
    { id: "9", date: "16/03/26 14:52" },
    { id: "10", date: "09/03/26 21:57" },
    { id: "11", date: "08/03/26 12:19" },
    { id: "12", date: "02/03/26 08:36" },
    { id: "13", date: "28/02/26 19:50" },
    { id: "14", date: "10/02/26 22:30" },
  ];

  const goToTransfer = () => {
    navigation.navigate("NotificationTransfer");
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <TitleMenuHeader
        title={"Notificaciones"}
        padding={26}
        size="menu2"
        gradientColors={["#FCA218", "#E96445"]}
        showBack
      />

      {/* TOP SPACE + ARROWS */}
      <View style={styles.topBar}>
        <View style={styles.arrowsContainer}>
          <Pressable>
            <Image
              source={require("../../../assets/images/transfer_view/icons/arrow-left.png")}
              style={styles.arrowIcon}
            />
          </Pressable>

          <Pressable>
            <Image
              source={require("../../../assets/images/transfer_view/icons/arrow-right.png")}
              style={styles.arrowIcon}
            />
          </Pressable>
        </View>
      </View>

      {/* LIST (SCROLLABLE) */}
      <ScrollView style={styles.listContainer} showsVerticalScrollIndicator={false}>
        {data.map((item) => (
          <Pressable key={item.id} style={styles.row} onPress={() => goToTransfer()}>
            {/* LEFT CIRCLE */}
            <View style={styles.circle} />

            {/* TEXT */}
            <View style={styles.textContainer}>
              <StyledText
                color="primary"
                font="number-bold"
                size="menu"
                style={styles.title}
              >
                Transferencia
              </StyledText>

              <StyledText
                color="soft"
                font="light"
                size="normal"
                style={styles.desc}
              >
                Estimado(a) ALEJANDRO GUILLERMO AREVALO CARRILLO, te informamos
              </StyledText>
            </View>

            {/* DATE */}
            <StyledText
              color="primary"
              font="number-bold"
              size="normal"
              style={styles.date}
            >
              {item.date}
            </StyledText>
          </Pressable>
        ))}

        {/* espacio abajo para que no se corte */}
        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  topBar: {
    width: "100%",
    height: 80,
    backgroundColor: "#fff",
    justifyContent: "center",
    boxShadow: "0px 4px 14px rgba(0, 0, 0, 0.09)",
    zIndex: 1,
  },

  arrowsContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingRight: 22,
    gap: 50,
  },

  arrowIcon: {
    width: 13,
    height: 13,
    resizeMode: "contain",
  },

  listContainer: {
    flex: 1,
    paddingTop: 10,
    backgroundColor: "#fff",
  },

  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 10,
    paddingHorizontal: 18,
  },

  circle: {
    width: 24,
    height: 24,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#2F4AA0",
    marginTop: 4,
    marginRight: 26,
    marginLeft: 6,
    top: 2,
  },

  textContainer: {
    flex: 1,
  },

  title: {
    marginBottom: 2,
  },

  desc: {
    lineHeight: 20,
    marginRight: -10,
  },

  date: {
    width: 90,
    textAlign: "right",
    marginTop: 4,
  },
});