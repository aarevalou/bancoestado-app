import React from "react";
import { StyleSheet, Pressable, View, Image } from "react-native";
import StyledText from "../common/StyledText";
import { COLORS } from "../../styles";

const StyledButton = ({
  title,
  enabled = false,
  onPress,
  onLongPress,
  delayLongPress = 500,
  style,
  source,
}) => {
  return (
    <Pressable
      style={[styles.button, !enabled && styles.disabled, style]}
      onPress={onPress}
      onLongPress={onLongPress}
      delayLongPress={delayLongPress}
      disabled={!enabled}
    >
      <View style={styles.content}>
        {source && <Image source={source} style={styles.icon} />}
        <StyledText
          style={[styles.fontEnabled, !enabled && styles.fontDisabled]}
          size="medium"
          font="number-bold"
        >
          {title}
        </StyledText>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.blue,
    paddingVertical: 9,
    paddingHorizontal: 24,
    borderRadius: 100,
    elevation: 5,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
  disabled: {
    backgroundColor: COLORS.gray,
    elevation: 0,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    width: 23,
    height: 23,
    marginRight: 8,
    resizeMode: "contain",
  },
  fontEnabled: {
    color: COLORS.white,
  },
  fontDisabled: {
    color: COLORS.gray2,
  },
});

export default StyledButton;
