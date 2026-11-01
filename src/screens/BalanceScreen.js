import React, { useRef, useState, useEffect } from "react";
import {
  View,
  Animated,
  Pressable,
  ScrollView,
  Image,
  StyleSheet,
  Dimensions,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import TitleMenuHeaderWhite from "../components/home/TitleMenuHeaderWhite";
import StyledText from "../components/common/StyledText";
import BlueButton from "../components/transfer/BlueButton";
import ArrowIcon from "../components/common/Arrow";
import TransferMenu from "../components/home/TransferMenu";
import { COLORS } from "../styles";
import { getUser, getTransfers } from "../storage";
import { formatCLP } from "../utils/utils";

const screenWidth = Dimensions.get("window").width;
const cardWidth = screenWidth / 2 - 38;

export const formatFullDateSpanish = (isoDateString) => {
  const date = new Date(isoDateString);
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };

  return date.toLocaleDateString("es-ES", options);
};

export const formatHourSpanish = (isoDateString) => {
  const date = new Date(isoDateString);
  const options = {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  };

  return date.toLocaleTimeString("es-ES", options).replace(":", ":") + " h";
};

export default function BalanceScreen() {
  const navigation = useNavigation();
  const slideAnim = useRef(new Animated.Value(400)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const transferSlideAnim = useRef(new Animated.Value(400)).current;
  const overlayAnim = useRef(new Animated.Value(0)).current;
  const [isTransferMenuVisible, setTransferMenuVisible] = useState(false);

  const [balance, setBalance] = useState(0);
  const [rut, setRut] = useState(0);
  const [transfers, setTransfers] = useState([]);

  const [selectedFilter, setSelectedFilter] = useState("todos");

  useEffect(() => {
    async function fetchTransfers() {
      const transfers = await getTransfers();
      if (transfers) {
        setTransfers(transfers);
      }
    }
    fetchTransfers();

    async function fetchUser() {
      const user = await getUser();
      if (user) {
        setBalance(user.balance || 0);
        setRut(user.rut || "0000");
      }
    }
    fetchUser();
  }, []);

  const filteredMovs = transfers
    .filter((movement) => {
      if (selectedFilter === "abonos") return movement.deposit;
      if (selectedFilter === "cargos") return !movement.deposit;
      return true;
    })
    .sort((a, b) => parseInt(b.id) - parseInt(a.id)); // Orden descendente por id

  const showTransferMenu = () => {
    setTransferMenuVisible(true);
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: false,
      }),
      Animated.timing(transferSlideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
      }),
      Animated.timing(overlayAnim, {
        toValue: 0.5,
        duration: 300,
        useNativeDriver: false,
      }),
    ]).start();
  };

  const hideTransferMenu = () => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 400,
        duration: 400,
        useNativeDriver: false,
      }),
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: false,
      }),
      Animated.timing(transferSlideAnim, {
        toValue: 400,
        useNativeDriver: false,
      }),
      Animated.timing(overlayAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: false,
      }),
    ]).start(() => setTransferMenuVisible(false));
  };

  const Continue = (screenName) => {
    navigation.navigate(screenName);
  };

  return (
    <View style={styles.header}>
      <TitleMenuHeaderWhite title="Saldos y movimientos" showBack />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          <View style={styles.card}>
            <View style={styles.accountHeader}>
              <View style={{ flexDirection: "row" }}>
                <StyledText color="primary" size="normal" font="extrabold">
                  CuentaRUT
                </StyledText>
              </View>
              <StyledText
                color="primary"
                size="normal"
                font="number-regular"
                style={{ paddingHorizontal: 4, marginTop: 1 }}
              >
                0000{rut}
              </StyledText>
            </View>
            <View style={{ flexDirection: "row", gap: 6,  marginBottom: 0 }}>
              <StyledText
              color="primary"
              size="movements"
              font="number-extrabold"
              style={{ marginTop: -6, marginBottom: 5}}
            >
              ${balance.toLocaleString("es-CL")}
              </StyledText>
              <Image source={require("../../assets/images/common/icons/eye.png")} style={{ width: 19, height: 12, marginTop: 1, marginLeft: 8 }} />
            </View>
            
            <StyledText color="primary" size="subtitle">
              Saldo disponible
            </StyledText>

            <View style={styles.line}>
              <View style={{ gap: 10 }}>
                <StyledText color="primary" size="tiny">
                  Saldo Contable
                </StyledText>
                <StyledText color="primary" size="tiny">
                  Retenciones
                </StyledText>
                <StyledText color="primary" size="tiny">
                  Disponible total
                </StyledText>
              </View>

              <View style={{ marginTop: -1.5, gap: 7.4, alignItems: "flex-end" }}>
                <StyledText
                  color="primary"
                  size="subtitle"
                  font="number-semibold"
                >
                  ${balance.toLocaleString("es-CL")}
                </StyledText>
                <StyledText
                  color="primary"
                  size="subtitle"
                  font="number-semibold"
                >
                  $0
                </StyledText>
                <StyledText
                  color="primary"
                  size="subtitle"
                  font="number-semibold"
                >
                  ${balance.toLocaleString("es-CL")}
                </StyledText>
              </View>
            </View>
          </View>
          <Pressable style={styles.button} onPress={() => Continue("Cartola")}>
            <StyledText color="white" size="medium" font="bold">
              Cartolas
            </StyledText>
          </Pressable>
        </View>
        <View style={styles.menuContainer}>
          <View>
            <StyledText color="primary" size="medium2" font="regular">
              Movimientos
            </StyledText>
            <View style={styles.movementFilters}>
              <BlueButton
                title="Todos"
                state={selectedFilter === "todos" ? "enabled=true" : "enabled=false"}
                onPress={() => setSelectedFilter("todos")}
                style={styles.movementFilterButton}
              />
              <BlueButton
                title="Abonos"
                state={selectedFilter === "abonos" ? "enabled=true" : "enabled=false"}
                onPress={() => setSelectedFilter("abonos")}
                style={styles.movementFilterButton}
              />
              <BlueButton
                title="Cargos"
                state={selectedFilter === "cargos" ? "enabled=true" : "enabled=false"}
                onPress={() => setSelectedFilter("cargos")}
                style={styles.movementFilterButton}
              />
            </View>
          </View>
          <View style={styles.whiteBox}></View>
          {filteredMovs.map((movement, index) => {
            const currentDate = movement.date.split("T")[0];
            const prevDate =
              index > 0 ? filteredMovs[index - 1].date.split("T")[0] : null;
            const isSameDateAsPrevious = currentDate === prevDate;

            return (
              <View key={`${movement.id}-${movement.date}`}>
                {!isSameDateAsPrevious && (
                  <View style={styles.bar}>
                    <View style={styles.separatorContainer}>
                      <View style={styles.separator} />
                    </View>
                    <Image
                      source={require("../../assets/images/balance_view/icons/date-icon.png")}
                      style={{
                        width: 16,
                        height: 16,
                        marginRight: 8,
                        marginTop: 2,
                      }}
                    />
                    <StyledText
                      color="primary"
                      size="normal"
                      font="number-medium"
                      style={{ marginTop: 2 }}
                    >
                      {formatFullDateSpanish(movement.date)}
                    </StyledText>
                  </View>
                )}

                <Pressable
                  onPress={() =>
                    navigation.navigate("MovementReceipt", {
                      name: movement.name,
                      amount: movement.amount,
                      date: movement.date,
                      t_number: movement.t_number,
                      deposit: movement.deposit,
                    })
                  }
                >
                  <View style={styles.item}>
                    <View>
                      <StyledText
                        size="medium"
                        font="bold"
                        style={{ marginTop: 5 }}
                      >
                        {movement.name}
                      </StyledText>
                      <StyledText
                        size="subtitle"
                        font="number-regular"
                        style={{ marginTop: 7, marginBottom: 10 }}
                      >
                        {formatHourSpanish(movement.date)}
                      </StyledText>
                    </View>
                    <View style={{ flexDirection: "row" }}>
                      <StyledText
                        color={movement.deposit ? "green" : "red"}
                        size="medium"
                        font="number-medium"
                        style={styles.chargeText}
                      >
                        {movement.deposit ? "" : "- "}
                        {formatCLP(movement.amount)}
                      </StyledText>
                      <ArrowIcon style={styles.arrow} />
                    </View>
                  </View>
                </Pressable>
              </View>
            );
          })}
        </View>
      </ScrollView>
      <Pressable onPress={showTransferMenu}>
        <Image
          source={require("../../assets/images/balance_view/icons/more-icon.png")}
          style={styles.moreIcon}
        />
      </Pressable>
      {isTransferMenuVisible && (
        <TransferMenu
          slideAnim={slideAnim}
          overlayAnim={overlayAnim}
          transferSlideAnim={transferSlideAnim}
          onClose={hideTransferMenu}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flex: 1,
    backgroundColor: "#F3F4F5",
  },
  container: {
    marginHorizontal: 10,
    padding: 16,
  },
  card: {
    flexDirection: "column",
    alignItems: "flex-start",
    paddingTop: 14,
    backgroundColor: "white",
    borderRadius: 8,
    boxShadow: "0px 3px 9px rgba(0, 0, 0, 0.1)",
    width: cardWidth,
    paddingHorizontal: 16,
    paddingBottom: 18,
    width: "100%",
  },
  button: {
    flex: 1,
    backgroundColor: COLORS.blue,
    boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.12)",
    paddingTop: 8,
    paddingBottom: 9,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginTop: 14,
    alignItems: "center",
  },
  accountHeader: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    marginBottom: 14,
  },
  line: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#8f9091",
    width: "100%",
  },
  whiteBox: {
    backgroundColor: COLORS.white,
    paddingVertical: 8,
    paddingHorizontal: "%100",
    marginBottom: -5,
    marginHorizontal: -20,
    zIndex: 1,
  },
  menuContainer: {
    backgroundColor: "#fff",
    marginTop: 3,
    paddingHorizontal: 18,
    paddingTop: 18,
    width: "100%",
  },
  movementFilters: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
    marginTop: 32,
    marginBottom: 16,
  },
  movementFilterButton: {
    flex: 1,
  },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    paddingTop: 16,
    paddingBottom: 2,
    borderColor: "#E8ECF0",
    borderBottomWidth: 2,
  },
  chargeText: {
    marginTop: -1,
    marginRight: 2,
  },
  arrow: {
    width: 20,
    height: 20,
  },
  bar: {
    flexDirection: "row",
    paddingTop: 15,
  },
  separatorContainer: {
    position: "absolute",
    top: -2,
    left: 0,
    right: 0,
    zIndex: -1,
  },

  line2: {
    borderColor: "#E8ECF0",
    borderTopWidth: 6,
    marginHorizontal: -10,
  },
  separator: {
    height: 7,
    backgroundColor: "#F5F7F7",
    marginHorizontal: -20,
  },
  moreIcon: {
    position: "absolute",
    bottom: 18,
    right: 22,
    width: 62,
    height: 62,
    zIndex: 10,
  },
});
