import React from 'react';
import { View, Text } from 'react-native';
import styles from './quoteStyles';

export default function QuoteCard() {
  return (
    <View style={styles.card}>
      <Text style={styles.quote}>
        "Har naam mein shakti hai, har jap mein shanti hai."
      </Text>
    </View>
  );
}