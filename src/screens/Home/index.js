import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import styles from './styles';
import MalaCircle from '../../components/MalaCircle';

import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
} from 'react-native-reanimated';

export default function Home() {
  const [count, setCount] = useState(0);
  const [mala, setMala] = useState(0);

  const scale = useSharedValue(1);

  const handleTap = () => {
    // 🔥 pulse animation
    scale.value = withSpring(1.1, {}, () => {
      scale.value = withSpring(1);
    });

    if (count + 1 === 108) {
      setMala(mala + 1);
      setCount(0);
    } else {
      setCount(count + 1);
    }
  };

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  return (
    <LinearGradient
      colors={['#0f0c29', '#302b63', '#24243e']}
      style={styles.container}
    >
      {/* 🔝 Header */}
      <View style={styles.header}>
        <Text style={styles.title}>नामस्मरणम्</Text>
        <Text style={styles.subtitle}>आज का साधना</Text>
      </View>

      {/* 🟡 Animated Mala */}
      <Animated.View style={[styles.malaWrapper, animatedStyle]}>
        <MalaCircle count={count} onPress={handleTap} />

        <View style={styles.centerText}>
          <Text style={styles.tap}>
            {count === 0 ? 'Tap to Begin' : 'Radhe Krishna'}
          </Text>
          <Text style={styles.count}>{count}/108</Text>
        </View>
      </Animated.View>

      {/* 📊 Floating Glass Card */}
      <Animated.View style={styles.statsCard}>
        <Text style={styles.cardTitle}>Today</Text>

        <View style={styles.row}>
          <Text style={styles.value}>{count}</Text>
          <Text style={styles.label}>Count</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.value}>{mala}</Text>
          <Text style={styles.label}>Mala</Text>
        </View>
      </Animated.View>

      {/* 🔥 Bottom Section */}
      <View style={styles.bottom}>
        <Text style={styles.journey}>Your Journey</Text>

        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: `${(mala / 5) * 100}%` },
            ]}
          />
        </View>

        <Text style={styles.quote}>
          एक नाम ही पर्याप्त है 🙏
        </Text>
      </View>
    </LinearGradient>
  );
}