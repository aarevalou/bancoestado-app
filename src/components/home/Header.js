import React, { useRef, useEffect } from "react";
import { useNavigation, useRoute } from "@react-navigation/native";
import {
  View,
  StyleSheet,
  ImageBackground,
  Animated,
  Image,
  Pressable,
} from "react-native";

export default function Header({onProfilePress}) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(-100)).current;
  const route = useRoute();
  const navigation = useNavigation();

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: false,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: false,
      }),
    ]).start();
  }, []);

  const goToNotif = () => {
    navigation.navigate("NotificationScreen");
  }

  return (
    <View>
      <ImageBackground
        source={require("../../../assets/images/home_view/backgrounds/banner.png")}
        style={styles.headerBackground}
      >
        <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
          <Image
            source={require("../../../assets/images/common/icons/banco-estado-logo.png")}
            style={{ width: 134, height: 40 }}
            resizeMode="contain"
          />

          <View style={styles.rightIcons}>
            <Pressable
              onPress={() => navigation.navigate("Search")}
              accessibilityRole="button"
              accessibilityLabel="Buscar"
            >
              <Image
                source={require("../../../assets/images/home_view/icons/search.png")}
                style={{ width: 38}}
                resizeMode="contain"
              />
            </Pressable>
            <Pressable onPress={() => goToNotif()}>
              <Image
                source={require("../../../assets/images/home_view/buttons/bell.png")}
                style={{ width: 38}}
                resizeMode="contain"
              />
            </Pressable>
            <Pressable onPress={onProfilePress}>
              <Image
                source={require("../../../assets/images/home_view/buttons/profile.png")}
                style={{ width: 38}}
                resizeMode="contain"
              />
            </Pressable>
          </View>
        </Animated.View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  headerBackground: {
    width: "100%",
    height: 80,
    marginBottom: 7,
    borderColor: 0,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  rightIcons: {
    flexDirection: "row",
    alignItems: "center",
    gap : 11,
  },
});
