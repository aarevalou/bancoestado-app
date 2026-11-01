import React, { useEffect, useState } from "react";
import { getTransfers, getUser, saveUser, TRANSFERS_KEY } from "./src/storage";
import * as Font from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ActionSheetProvider } from "@expo/react-native-action-sheet";
import {
  View,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Platform,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { initializeData } from "./src/utils/utils";

import LoginScreen from "./src/screens/LoginScreen";
import PasswordScreen from "./src/screens/PasswordScreen";
import MainScreen from "./src/screens/MainScreen";
import TransferListScreen from "./src/screens/TransferListScreen";
import EnterRUTScreen from "./src/screens/EnterRUTScreen";
import NewRecipientScreen from "./src/screens/NewRecipientFormScreen";
import ConfirmFormScreen from "./src/screens/ConfirmFormScreen";
import RealizedScreen from "./src/screens/RealizedScreen";
import BalanceScreen from "./src/screens/BalanceScreen";
import SearchScreen from "./src/screens/SearchScreen";
import MovementReceiptScreen from "./src/screens/MovementReceiptScreen";
import HelpScreen from "./src/screens/subscreens/HelpScreen";
import PoliciesScreen from "./src/screens/subscreens/PoliciesScreen";
import BiometricScreen from "./src/screens/subscreens/BiometricScreen";
import InitScreen from "./src/screens/subscreens/InitScreen";
import LoadingScreen from "./src/screens/subscreens/LoadingScreen";
import TransferFormScreen from "./src/screens/TransferFormScreen";
import CartolaScreen from "./src/screens/CartolaScreen";
import CartolaSendedScreen from "./src/screens/subscreens/CartolaSendedScreen";
import ReadyScreen from "./src/screens/subscreens/ReadyScreen";
import UpdateFormScreen from "./src/screens/UpdateFormScreen";
import EmergencyScreen from "./src/screens/subscreens/EmergencyScreen";
import NotificationScreen from "./src/screens/NotificationScreen";
import NotificationListScreen from "./src/screens/subscreens/NotificationListScreen";
import NotificationTransferScreen from "./src/screens/subscreens/NotificationTransferScreen";
import LoadingPost from "./src/screens/subscreens/LoadingPost";
import ApiFormScreen from "./src/screens/subscreens/ApiFormScreen";

const Stack = createNativeStackNavigator();

const loadFonts = async () => {
  await Font.loadAsync({
    light: require("./assets/fonts/Raleway-Regular.ttf"),
    regular: require("./assets/fonts/Raleway-Medium.ttf"),
    semibold: require("./assets/fonts/Raleway-SemiBold.ttf"),
    bold: require("./assets/fonts/Raleway-Bold.ttf"),
    extrabold: require("./assets/fonts/Raleway-ExtraBold.ttf"),
    "number-regular": require("./assets/fonts/NunitoSans_10pt-Regular.ttf"),
    "number-medium": require("./assets/fonts/NunitoSans_10pt-Medium.ttf"),
    "number-bold": require("./assets/fonts/NunitoSans_10pt-Bold.ttf"),
    "number-semibold": require("./assets/fonts/NunitoSans_10pt-SemiBold.ttf"),
    "number-extrabold": require("./assets/fonts/NunitoSans_10pt-ExtraBold.ttf"),
  });
};

export default function App() {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    const prepareResources = async () => {
      await SplashScreen.preventAutoHideAsync();
      await loadFonts();
      setFontsLoaded(true);
      await SplashScreen.hideAsync();
      await initializeData();
    };

    prepareResources();
  }, []);

  if (!fontsLoaded) {
    return <View />;
  }

  return (
    <ActionSheetProvider>
      <NavigationContainer>
        <SafeAreaView style={styles.container}>
          <Stack.Navigator
            screenOptions={{ headerShown: false, animation: "none" }}
          > 
            <Stack.Screen name="Init" component={InitScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Help" component={HelpScreen} />
            <Stack.Screen name="Loading" component={LoadingScreen} />
            <Stack.Screen name="Main" component={MainScreen} />
            <Stack.Screen name="Policies" component={PoliciesScreen} />
            <Stack.Screen name="Realized" component={RealizedScreen} />
            <Stack.Screen name="Biometric" component={BiometricScreen} />
            <Stack.Screen name="NewRecipient" component={NewRecipientScreen} />
            <Stack.Screen name="Password" component={PasswordScreen} />
            <Stack.Screen name="EnterRUT" component={EnterRUTScreen} />
            <Stack.Screen name="TransferList" component={TransferListScreen} />
            <Stack.Screen name="TransferForm" component={TransferFormScreen} />
            <Stack.Screen name="ConfirmForm" component={ConfirmFormScreen} />
            <Stack.Screen name="Balance" component={BalanceScreen} />
            <Stack.Screen name="Search" component={SearchScreen} />
            <Stack.Screen name="MovementReceipt" component={MovementReceiptScreen} />
            <Stack.Screen name="Cartola" component={CartolaScreen} />
            <Stack.Screen name="CartolaSended" component={CartolaSendedScreen} />
            <Stack.Screen name="Ready" component={ReadyScreen} />
            <Stack.Screen name="UpdateForm" component={UpdateFormScreen} />
            <Stack.Screen name="Emergency" component={EmergencyScreen} />
            <Stack.Screen name="NotificationScreen" component={NotificationScreen} />
            <Stack.Screen name="NotificationList" component={NotificationListScreen} />
            <Stack.Screen name="NotificationTransfer" component={NotificationTransferScreen} />
            <Stack.Screen name="LoadingPost" component={LoadingPost} />
            <Stack.Screen name="ApiForm" component={ApiFormScreen} />


          </Stack.Navigator>
        </SafeAreaView>
      </NavigationContainer>
    </ActionSheetProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "black",
    opacity: 0.5,
    zIndex: 10,
  },
  transferMenuContainer: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 11,
    width: "100%",
    alignItems: "center",
  },
});
