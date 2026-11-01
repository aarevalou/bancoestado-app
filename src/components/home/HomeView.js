import React, { useRef, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  StyleSheet,
  Animated,
  ScrollView,
  Platform,
  Pressable,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import AccountCard from "../../components/home/AccountCard";
import RUTCard from "../../components/home/RUTCard";
import ServicesGrid from "../../components/home/ServicesGrid";
import Header from "../../components/home/Header";
import BannerCarousel from "../../components/home/BannerCarousel";
import PIGCard from "./PIGCard";

export default function HomeView({ onProfilePress }) {
  const backgroundAnim = useRef(new Animated.Value(-50)).current;

  useEffect(() => {
    Animated.timing(backgroundAnim, {
      toValue: 0,
      duration: 1500,
      useNativeDriver: Platform.OS !== "web",
    }).start();
  }, []);

  return (
    <SafeAreaView style={styles.container} edges={["bottom", "left", "right"]}>
      <View style={styles.container}>
        <StatusBar
          barStyle="light-content"
          backgroundColor="transparent"
          translucent={true}
        />
        <Header onProfilePress={onProfilePress} />
        <ScrollView style={styles.content}>
          <Animated.Image
            source={require("../../../assets/images/common/backgrounds/banner3.png")}
            resizeMode="cover"
            style={[
              styles.backgroundImage,
              { transform: [{ translateY: backgroundAnim }] },
            ]}
          />
          <AccountCard />
          <BannerCarousel />
          <RUTCard />
          {/* <PIGCard /> */}
          <ServicesGrid />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  backdrop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  content: {
    flex: 1,
    marginTop: -20,
  },
  backgroundImage: {
    width: "120%",
    height: "30%",
    position: "absolute",
    top: -85,
    left: "-5%",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
});
