import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import PinKeypad from '../components/common/PinKeypad';

export default function PasswordScreen({ navigation }) {
  const [pin, setPin] = useState('');

  const handlePinInput = (digit) => {
    if (pin.length < 4) {
      const newPin = pin + digit;
      setPin(newPin);
      if (newPin.length === 4) {
        setTimeout(() => navigation.navigate('Home'), 500);
      }
    }
  };

  const handleDelete = () => {
    setPin(pin.slice(0, -1));
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.closeButton}
        onPress={() => navigation.goBack()}
      >
        <MaterialIcons name="close" size={30} color="#333" />
      </TouchableOpacity>

      <View style={styles.content}>
        <MaterialIcons name="lock" size={50} color="#4666B0" />
        <Text style={styles.title}>Ingresa tu clave</Text>

        <View style={styles.pinContainer}>
          {[...Array(4)].map((_, index) => (
            <View 
              key={index} 
              style={[
                styles.pinDot,
                pin.length > index && styles.pinDotFilled
              ]} 
            />
          ))}
        </View>

        <TouchableOpacity>
          <Text style={styles.forgotText}>¿Problemas con tu clave?</Text>
        </TouchableOpacity>

        <PinKeypad onPress={handlePinInput} onDelete={handleDelete} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  closeButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    color: '#333',
    marginTop: 20,
    marginBottom: 40,
  },
  pinContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 40,
  },
  pinDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#4666B0',
    marginHorizontal: 10,
  },
  pinDotFilled: {
    backgroundColor: '#4666B0',
  },
  forgotText: {
    color: '#4666B0',
    fontSize: 16,
    marginBottom: 40,
  },
});