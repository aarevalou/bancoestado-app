import React from "react";
import { StyleSheet, Pressable, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialIcons } from "@expo/vector-icons";
import StyledText from "../common/StyledText";
import { useNavigation } from "@react-navigation/native";
import { COLORS } from "../../styles";

export default function TitleHeader({ title }) {
  const navigation = useNavigation();

  return (
    <View>
      <View style={styles.topLine} />
      <LinearGradient
        //colors={["#FBA417", "#EE743B"]}
        colors={["#FFF", "#FFF"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.header}
      >
        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <MaterialIcons name="arrow-back" size={24} color={COLORS.primary} />
        </Pressable>
        <StyledText color="primary" size="menu" font="bold">
          {title}
        </StyledText>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 25,
    paddingVertical: 15,
    flexDirection: "row",
    alignItems: "center",
  },
  backButton: {
    marginRight: 10,
  },
  topLine: {
    height: 1.2,
    backgroundColor: COLORS.orange,
    marginBottom: 6, // separación opcional del título
  },
});
