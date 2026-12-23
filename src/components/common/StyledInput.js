import React, { useState, useEffect, useRef } from "react";
import {
  TextInput,
  View,
  StyleSheet,
  Animated,
  Text,
  Modal,
  TouchableOpacity,
  FlatList,
  TouchableWithoutFeedback,
  Platform,
} from "react-native";

import { Picker } from "@react-native-picker/picker";

import { COLORS } from "../../styles";
import { FONT_SIZES } from "../../styles";
import { formatRUT } from "../../utils/utils";

const StyledInput = ({
  title,
  placeholder,
  keyboardType = "default",
  onValidate,
  onChangeText,
  isRUT = false,
  list,
  editable = true,
  textvalue,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [value, setValue] = useState(null);
  const [borderColor] = useState(new Animated.Value(0));
  const animatedShadowOpacity = useRef(new Animated.Value(1)).current;
  const [options, setOptions] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);

  // animación del contenedor del modal
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (value === null && textvalue) {
      setValue(textvalue);
    }
  }, [textvalue]);

  useEffect(() => {
    if (list) {
      const parsed = list.split(",").map((item, index) => ({
        key: index.toString(),
        label: item.trim(),
        value: item.trim(),
      }));
      setOptions(parsed);
    }
  }, [list]);

  const handleChangeText = (text) => {
    const nextValue = isRUT ? text.replace(/[^0-9kK]/g, "") : text;
    setValue(nextValue);
    onChangeText?.(nextValue);
    if (isRUT) {
      const isValid = nextValue.length >= 8;
      onValidate?.(isValid);
    }
  };

  const handleFocus = () => {
    setIsFocused(true);
    if (isRUT) {
      setValue((currentValue) => currentValue?.replace(/[^0-9kK]/g, "") ?? "");
    }
  };

  const handleBlur = () => {
    setIsFocused(false);
    if (isRUT) {
      setValue((currentValue) => formatRUT(currentValue || ""));
    }
  };

  useEffect(() => {
    Animated.parallel([
      Animated.timing(borderColor, {
        toValue: isFocused ? 1 : 0,
        duration: 300,
        useNativeDriver: false,
      }),
      Animated.timing(animatedShadowOpacity, {
        toValue: isFocused ? 1 : 0,
        duration: 300,
        useNativeDriver: false,
      }),
    ]).start();
  }, [isFocused]);

  const borderColorInterpolated = borderColor.interpolate({
    inputRange: [0, 1],
    outputRange: [COLORS.soft, COLORS.red2],
  });

  const titleColorInterpolated = borderColor.interpolate({
    inputRange: [0, 1],
    outputRange: [COLORS.primary, COLORS.red2],
  });

  // Animación de entrada tipo rebote
  const openModal = () => {
    setModalVisible(true);
    scaleAnim.setValue(0.8);
    opacityAnim.setValue(0);
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 100,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <View style={styles.container}>
      <Animated.Text
        style={[
          styles.inputText,
          editable && { color: titleColorInterpolated },
        ]}
      >
        {title}
      </Animated.Text>
      <Animated.View
        style={[
          styles.inputContainer,
          {
            borderColor: borderColorInterpolated,
            shadowOpacity: animatedShadowOpacity,
          },
          !editable && {
            backgroundColor: COLORS.gray,
            borderColor: COLORS.gray2,
          },
        ]}
      >
        {list ? (
          <>
            {Platform.OS === "ios" || Platform.OS === "web" ? (
              <>
                <TouchableOpacity
                  onPress={openModal}
                  style={styles.dropdownButton}
                >
                  <Text
                    style={value ? styles.selectedText : styles.placeholderText}
                  >
                    {value || placeholder}
                  </Text>
                </TouchableOpacity>

                {/* Modal animado solo para iOS/Web */}
                <Modal
                  transparent
                  visible={modalVisible}
                  animationType="none"
                  onRequestClose={() => setModalVisible(false)}
                >
                  <TouchableWithoutFeedback
                    onPress={() => setModalVisible(false)}
                  >
                    <View style={styles.modalOverlay}>
                      <TouchableWithoutFeedback>
                        <Animated.View
                          style={[
                            styles.modalContainer,
                            {
                              transform: [{ scale: scaleAnim }],
                              opacity: opacityAnim,
                            },
                          ]}
                        >
                          <FlatList
                            data={options}
                            keyExtractor={(item) => item.key}
                            renderItem={({ item, index }) => (
                              <TouchableOpacity
                                style={styles.optionItem}
                                onPress={() => {
                                  setValue(item.value);
                                  onChangeText?.(item.value);
                                  onValidate?.(true);
                                  setModalVisible(false);
                                }}
                              >
                                <Text style={styles.optionText}>
                                  {item.label}
                                </Text>
                              </TouchableOpacity>
                            )}
                          />
                        </Animated.View>
                      </TouchableWithoutFeedback>
                    </View>
                  </TouchableWithoutFeedback>
                </Modal>
              </>
            ) : (
              // Android nativo
              <Picker
                selectedValue={value}
                dropdownIconColor={COLORS.primary}
                selectionColor={COLORS.blue}
                onValueChange={(itemValue) => {
                  if (itemValue === null) return;
                  setValue(itemValue);
                  onChangeText?.(itemValue);
                  onValidate?.true;
                }}
                enabled={editable}
                style={{
                  color: value ? COLORS.primary : COLORS.soft2,
                  fontSize: 13.9, // 👈 tamaño general
                }}
              >
                {/* Placeholder */}
                <Picker.Item
                  label={placeholder}
                  value={null}
                  style={{
                    fontSize: 13.9, // 👈 tamaño del placeholder
                    color: COLORS.white,
                  }}
                />

                {options.map((opt) => (
                  <Picker.Item
                    key={opt.key}
                    label={opt.label}
                    value={opt.value}
                    style={{
                      fontSize: 13.9, // 👈 tamaño de opciones normales
                      color: COLORS.white,
                    }}
                  />
                ))}
              </Picker>
            )}
          </>
        ) : (
          <TextInput
            style={[
              styles.input,
              value?.length > 0
                ? { fontWeight: "700", color: COLORS.primary }
                : { fontWeight: "400" },
              !editable && { fontWeight: "700", color: COLORS.gray2 },
            ]}
            placeholder={placeholder}
            placeholderTextColor={editable ? COLORS.soft2 : COLORS.gray2}
            keyboardType={keyboardType}
            value={value}
            editable={editable !== false}
            onChangeText={handleChangeText}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
        )}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { width: "100%", marginBottom: 20 },
  inputText: {
    marginBottom: 4,
    fontWeight: "700",
    fontSize: FONT_SIZES.normal,
  },
  inputContainer: {
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 12,
    paddingVertical: 2,
    height: FONT_SIZES.medium * 3,
    justifyContent: "center",
    backgroundColor: COLORS.white,
    shadowOffset: { width: 0, height: 0 },
    shadowColor: COLORS.softorange,
    shadowRadius: 7,
  },
  dropdownButton: {
    height: 45,
    justifyContent: "center",
  },
  placeholderText: {
    fontSize: FONT_SIZES.medium,
    color: COLORS.soft2,
  },
  selectedText: {
    fontSize: FONT_SIZES.medium2,
    fontWeight: "700",
    color: COLORS.primary,
  },
  input: {
    fontWeight: "400",
    fontSize: FONT_SIZES.medium2,
    height: 40,
    textAlignVertical: "center",
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.65)",
  },
  modalContainer: {
    marginTop: 50,
    width: "72%",
    maxHeight: "83.5%",
    backgroundColor: "#202124",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#45484e",
    shadowOffset: { width: 0, height: 0 },
    shadowColor: "#000",
    shadowOpacity: 0.35,
    shadowRadius: 20,
  },
  optionItem: {
    paddingVertical: 12,
    borderBottomWidth: 0.7,
    borderBottomColor: "#45484e",
  },
  optionText: {
    fontSize: FONT_SIZES.title,
    paddingLeft: 35,
    color: COLORS.white,
  },
});

export default StyledInput;
