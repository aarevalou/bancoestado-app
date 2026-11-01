import React from "react";
import { View, Image, Pressable, StyleSheet } from "react-native";
import StyledText from "../common/StyledText";
import ArrowIcon from "../common/Arrow";
import { COLORS } from "../../styles";

export default function OptionItem({ icon, title, subtitle, onPress }) {
  return (
    <Pressable style={styles.container} onPress={onPress}>
      <View style={styles.content}>
        {icon && (
          <Image source={icon} style={styles.icon} resizeMode="contain" />
        )}
        <View style={styles.textContainer}>
          <StyledText size="medium" font="bold">
            {title}
          </StyledText>
          <StyledText size="normal" font="regular" style={styles.subtitle}>
            {subtitle}
          </StyledText>
        </View>
      </View>
      <ArrowIcon></ArrowIcon>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 4,
    borderBottomWidth: 1.5,
    borderBottomColor: COLORS.gray,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  icon: {
    width: 25,
    height: 25,
    marginRight: 12,
  },
  textContainer: {
    flexShrink: 1,
  },
  subtitle: {
    marginTop: 2,
    lineHeight: 22,
    paddingRight: 45,
  },
});
