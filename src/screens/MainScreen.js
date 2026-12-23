import React, { useEffect, useRef, useState } from "react";
import {
  View,
  StyleSheet,
  Animated,
  Platform,
  Dimensions,
  StatusBar,
} from "react-native";
import HomeView from "../components/home/HomeView";
import SecurityView from "../components/home/SecurityView";
import MoreView from "../components/home/MoreView";
import BottomNavigation from "../components/home/BottomNavigation";
import TransferMenu from "../components/home/TransferMenu";
import ProfileMenu from "../components/home/ProfileMenu";
import { COLORS } from "../styles";
import { useNavigation, useRoute } from "@react-navigation/native";

const { width } = Dimensions.get("window");

export default function MainScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const backgroundAnim = useRef(new Animated.Value(-50)).current;
  const [activeView, setActiveView] = useState("home");

  useEffect(() => {
    if (route.params?.activeView) {
      setActiveView(route.params.activeView);
      navigation.setParams({ activeView: undefined });
    }
  }, [navigation, route.params?.activeView]);

  const [isTransferMenuVisible, setTransferMenuVisible] = useState(false);
  const slideAnim = useRef(new Animated.Value(400)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const transferSlideAnim = useRef(new Animated.Value(400)).current;
  const overlayAnim = useRef(new Animated.Value(0)).current;

  const [isProfileMenuVisible, setProfileMenuVisible] = useState(false);
  const profileSlideAnim = useRef(new Animated.Value(width)).current;
  const profileOverlayAnim = useRef(new Animated.Value(0)).current;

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

  const showProfileMenu = () => {
    setProfileMenuVisible(true);
    Animated.parallel([
      Animated.timing(profileSlideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
      }),
      Animated.timing(profileOverlayAnim, {
        toValue: 0.5,
        duration: 300,
        useNativeDriver: false,
      }),
    ]).start();
  };

  const hideProfileMenu = () => {
    Animated.parallel([
      Animated.timing(profileSlideAnim, {
        toValue: width,
        duration: 300,
        useNativeDriver: false,
      }),
      Animated.timing(profileOverlayAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
      }),
    ]).start(() => setProfileMenuVisible(false));
  };

  return (
    <View style={styles.container}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />

      {activeView === "home" && <HomeView onProfilePress={showProfileMenu} />}
      {activeView === "security" && <SecurityView />}
      {activeView === "more" && <MoreView />}

      <BottomNavigation
        currentTab={activeView}
        onTabChange={setActiveView}
        onTransferPress={showTransferMenu}
      />

      {isTransferMenuVisible && (
        <TransferMenu
          slideAnim={slideAnim}
          overlayAnim={overlayAnim}
          transferSlideAnim={transferSlideAnim}
          onClose={hideTransferMenu}
        />
      )}
      {isProfileMenuVisible && (
        <ProfileMenu
          onClose={hideProfileMenu}
          slideAnim={profileSlideAnim}
          overlayAnim={profileOverlayAnim}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
    backgroundColor: COLORS.orange,
    // paddingTop solo si quieres compensar la barra en Android
    // quítalo si quieres que todo se dibuje debajo completamente
    // paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
});
