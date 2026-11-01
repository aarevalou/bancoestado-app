import React, { useRef, useState } from "react";
import { View, StyleSheet } from "react-native";
import Video from "react-native-video";
import { useNavigation, useRoute } from "@react-navigation/native";

export default function ReadyScreen() {
  const navigation = useNavigation();
  const route = useRoute();

  const videoRef = useRef(null);
  const [videoVisible, setVideoVisible] = useState(false);

  const params = route.params || {};

  return (
    <View style={styles.container}>
      <Video
        ref={videoRef}
        source={require("../../../assets/videos/ready.mp4")}
        style={[styles.video, { opacity: videoVisible ? 1 : 0 }]}
        resizeMode="cover"
        repeat={false}
        muted={false}
        paused={false}
        onLoad={() => {
          setTimeout(() => {
            setVideoVisible(true);
          }, 150);
        }}
        onEnd={() => {
          navigation.replace("Realized", params); // 👈 mejor que navigate
        }}
        onError={(err) => {
          console.log("VIDEO ERROR:", err);
          navigation.replace("Realized", params);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  video: {
    position: "absolute",
    top: -16,
    left: -2,
    width: "103%",
    height: "103%",
  },
});