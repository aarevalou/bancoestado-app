import { StyleSheet, Dimensions, Animated } from "react-native";
import { PixelRatio } from "react-native";

const { width } = Dimensions.get("window");

const ZOOM = 0.86;
const scale = PixelRatio.get();

const z = (n) => ((n * ZOOM) / scale) * scale;

export const toggleProfile = (
  profileSlideAnim,
  overlayAnim,
  show,
  setShowProfile,
) => {
  Animated.parallel([
    Animated.timing(profileSlideAnim, {
      toValue: show ? 0 : width,
      duration: 300,
      useNativeDriver: false,
    }),
    Animated.timing(overlayAnim, {
      toValue: show ? 0.5 : 0,
      duration: 300,
      useNativeDriver: false,
    }),
  ]).start();
  setShowProfile(show);
};

export const COLORS = {
  primary: "#2c3038ff",
  secondary: "#6B6E74",
  orange: "#FF9000",
  softorange: "#FFE4CC",
  soft: "#797c83",
  soft2: "#55585eff",
  gray: "#F6F6F7",
  gray2: "#C4C5C7",
  gray3: "#BBBCBF",
  blue: "#3F51B5",
  white: "#FFFFFF",
  green: "#00CD91",
  black: "#00000",
  red: "#D53F40",
  red2: "#A53125",
};

export const FONT_WEIGHTS = {
  light: "350",
  regular: "500",
  semibold: "600",
  bold: "750",
  extrabold: "800",
};

export const FONT_SIZES = {
  normal: z(14),
  medium: z(15),
  medium2: z(16),
  title: z(17),
  menu: z(18),
  mid: z(20),
  menu2: z(21),
  big: z(22),
  big2: z(23),
  balance: z(30),
  movements: z(24),
  subtitle: z(13),
  tiny: z(12),
};

export const SPACING = {
  xs: z(4),
  s: z(8),
  m: z(16),
  l: z(24),
  xl: z(32),
};

export const RADIUS = {
  s: z(6),
  m: z(10),
  l: z(16),
};

export const GLOBAL = StyleSheet.create({
  container: {
    flex: 1,
    padding: SPACING.m,
    backgroundColor: COLORS.primary,
  },
  text: {
    fontSize: FONT_SIZES.normal,
    color: COLORS.secondary,
  },
});
