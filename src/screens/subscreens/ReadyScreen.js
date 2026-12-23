import React, { useEffect, useState } from "react";
import { View, StyleSheet } from "react-native";
import { VideoView, useVideoPlayer } from "expo-video";
import { useNavigation, useRoute } from "@react-navigation/native";

export default function ReadyScreen() {
  const navigation = useNavigation();
  const route = useRoute();

  const [videoVisible, setVideoVisible] = useState(false);

  const params = route.params || {};
  const player = useVideoPlayer(
    require("../../../assets/videos/ready.mp4"),
    (videoPlayer) => {
      videoPlayer.play();
    }
  );

  useEffect(() => {
    const endSubscription = player.addListener("playToEnd", () => {
      navigation.replace("Realized", params);
    });
    const errorSubscription = player.addListener("statusChange", (event) => {
      if (event.status === "error") {
        navigation.replace("Realized", params);
      }
    });

    return () => {
      endSubscription.remove();
      errorSubscription.remove();
    };
  }, [navigation, params, player]);

  return (
    <View style={styles.container}>
      <VideoView
        player={player}
        style={[styles.video, { opacity: videoVisible ? 1 : 0 }]}
        contentFit="cover"
        nativeControls={false}
        onFirstFrameRender={() => setVideoVisible(true)}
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