import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function PinKeypad({ onPress, onDelete }) {
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0];

  return (
    <View style={styles.keypad}>
      {numbers.map((number, index) => (
        <TouchableOpacity
          key={index}
          style={styles.key}
          onPress={() => number !== '' && onPress(number)}
        >
          <Text style={styles.keyText}>{number}</Text>
        </TouchableOpacity>
      ))}
      <TouchableOpacity style={styles.key} onPress={onDelete}>
        <MaterialIcons name="backspace" size={24} color="#333" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  keypad: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    width: '80%',
  },
  key: {
    width: '33.33%',
    height: 70,
    justifyContent: 'center',
    alignItems: 'center',
  },
  keyText: {
    fontSize: 24,
    color: '#333',
  },
});