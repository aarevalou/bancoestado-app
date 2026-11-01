import { Image } from "react-native";

export default function ArrowIcon() {
  return (
    <Image
      source={require("../../../assets/images/common/icons/chevron.png")}
      style={{ width: 18, height: 18 }}
      resizeMode="contain"
    />
  );
}
