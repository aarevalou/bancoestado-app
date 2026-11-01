import React from 'react';
import { Text } from 'react-native';
import { COLORS , FONT_SIZES } from '../../styles';

const StyledText = ({ color = 'primary', size = 'normal', font = 'regular', style, children }) => {
  return (
    <Text
      style={[
        { color: COLORS[color] },
        { fontSize: FONT_SIZES[size] },
        { fontFamily: font },
        style,
      ]}
    >
      {children}
    </Text>
  );
};

export default StyledText;