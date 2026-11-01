import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import StyledButton from "../../components/common/StyledButton";
import StyledText from "../../components/common/StyledText";
import { COLORS } from "../../styles";
import { getApiUrl, saveApiUrl } from "../../storage"; // 👈 importante

export default function ApiFormScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const [apiUrl, setApiUrl] = useState("");

  // 🔄 Cargar URL actual
  useEffect(() => {
    const loadUrl = async () => {
      const savedUrl = await getApiUrl();
      if (savedUrl) {
        setApiUrl(savedUrl);
      }
    };

    loadUrl();
  }, []);

  // 💾 Guardar nueva URL
  const handleSave = async () => {
    if (!apiUrl || !apiUrl.startsWith("http")) {
      Alert.alert("Error", "Ingresa una URL válida");
      return;
    }

    try {
      await saveApiUrl(apiUrl);
      Alert.alert("Listo", "API URL actualizada correctamente");
      navigation.goBack();
    } catch (error) {
      Alert.alert("Error", "No se pudo guardar la URL");
      console.error(error);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.content}>
        <StyledText size="big" font="bold" style={{ marginBottom: 20 }}>
          Configurar API
        </StyledText>

        <TextInput
          style={styles.input}
          placeholder="https://tu-api.com"
          value={apiUrl}
          onChangeText={setApiUrl}
          autoCapitalize="none"
        />

        <StyledButton
          title="Aplicar"
          enabled={apiUrl.length > 5}
          onPress={handleSave}
          style={{ marginTop: 20 }}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background || "#fff",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
  },
  content: {
    width: "100%",
    alignItems: "center",
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: COLORS.gray2,
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    backgroundColor: "#fff",
  },
});
