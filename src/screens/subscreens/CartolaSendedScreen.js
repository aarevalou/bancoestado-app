import React, { useState } from "react";
import { VideoView, useVideoPlayer } from "expo-video";
import { View, StyleSheet, Pressable } from "react-native";
import StyledButton from "../../components/common/StyledButton";
import StyledText from "../../components/common/StyledText";
import { COLORS } from "../../styles";

const CartolaSendedScreen = ({ navigation }) => {
  const [videoVisible, setVideoVisible] = useState(false);
  const player = useVideoPlayer(
    require("../../../assets/videos/check-cartola.mp4"),
    (videoPlayer) => {
      videoPlayer.muted = true;
      videoPlayer.play();
    }
  );

  return (
    <View style={styles.content}>
      <View style={styles.videoContainer}>
        <VideoView
          player={player}
          style={[styles.video, { opacity: videoVisible ? 1 : 0 }]}
          contentFit="cover"
          nativeControls={false}
          onFirstFrameRender={() => setVideoVisible(true)}
        />
      </View>

      {/* BOTONES SOLO CUANDO EL VIDEO ESTÉ LISTO */}
      {videoVisible && (
        <View style={styles.btnContainer}>
          <StyledButton
            title="Volver a cartolas"
            enabled
            onPress={() => navigation.navigate("Cartola")}
          />

          <Pressable
            style={styles.btnOther}
            onPress={() => navigation.navigate("Main")}
          >
            <StyledText color="blue" font="number-bold" size="medium">
              Ir a inicio
            </StyledText>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  content: {
    flex: 1,
    backgroundColor: "#fff",
  },

  videoContainer: {
    width: "100%",
    height: "70%",
    backgroundColor: "#fff",
    overflow: "hidden",
  },

  video: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: 796,
  },

  btnContainer: {
    width: "100%",
    paddingHorizontal: 24,
    paddingBottom: 30,
    marginTop: "auto",
  },

  btnOther: {
    borderColor: COLORS.blue,
    borderWidth: 2,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 16,
    paddingVertical: 10,
    width: "100%",
  },
});

export default CartolaSendedScreen;
