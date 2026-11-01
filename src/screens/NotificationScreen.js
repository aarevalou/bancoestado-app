import React from "react";
import { View, StyleSheet, Pressable, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import StyledText from "../components/common/StyledText";
import { COLORS } from "../styles";
import TitleMenuHeader from "../components/home/TitleMenuHeader";

export default function NotificationScreen() {
  const navigation = useNavigation();

  const notifications = [
    {
      id: "1",
      title: "Avisos",
      icon: require("../../assets/images/transfer_view/icons/notif1.png"),
      count: 5,
    },
    {
      id: "2",
      title: "Transferencias",
      icon: require("../../assets/images/transfer_view/icons/notif2.png"),
      count: 25,
    },
    {
      id: "3",
      title: "Ofertas",
      icon: require("../../assets/images/transfer_view/icons/notif3.png"),
      count: 0,
    },
    {
      id: "4",
      title: "Todos",
      icon: require("../../assets/images/transfer_view/icons/notif4.png"),
      count: 30,
    },
  ];

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <TitleMenuHeader
        title="Notificaciones"
        padding={26}
        size="menu2"
        gradientColors={["#FCA218", "#E96445"]}
        showBack
      />

      {/* LIST */}
      <View style={styles.listContainer}>
        {notifications.map((item) => (
          <Pressable
            key={item.id}
            style={styles.row}
            onPress={() =>
              navigation.navigate("NotificationList", { type: item.title })
            }
          >
            <View style={styles.leftRow}>
              <Image source={item.icon} style={styles.icon} />
              <StyledText
                color="primary"
                font="number-medium"
                size="menu"
                style={styles.rowText}
              >
                {item.title}
              </StyledText>
            </View>

            <View style={styles.badge}>
              <StyledText
                color="white"
                font="number-medium"
                size="medium"
                style={{ top: 1 }}
              >
                {item.count}
              </StyledText>
            </View>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  header: {
    width: "100%",
    height: 120,
    backgroundColor: COLORS.orange,
    justifyContent: "center",
    paddingTop: 25,
    paddingHorizontal: 20,
  },

  backBtn: {
    position: "absolute",
    left: 20,
    top: 55,
    zIndex: 99,
  },

  backIcon: {
    width: 22,
    height: 22,
  },

  listContainer: {
    flex: 1,
    backgroundColor: "#fff",
  },

  row: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 22,
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: "#EFEFEF",
  },

  leftRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
  },

  icon: {
    width: 38,
    height: 38,
    resizeMode: "contain",
  },

  rowText: {
    marginTop: 2,
  },

  badge: {
    backgroundColor: COLORS.blue,
    paddingVertical: 2,
    borderRadius: 20,
    minWidth: 40,
    alignItems: "center",
    justifyContent: "center",
  },
});
