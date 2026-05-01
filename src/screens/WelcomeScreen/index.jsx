import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import styles from './styles';
import QuoteCard from '../../components/QuoteCard'
import UserDetails from '../UserDetails';

export default function WelcomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      
      {/* Top Section */}
      <View style={styles.topContainer}>
        <Text style={styles.title}>नामस्मरणम्</Text>
        <Text style={styles.subtitle}>Naam Smaran</Text>
      </View>

      {/* Center Image */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/4727/4727424.png' }}
          style={styles.image}
        />
      </View>

      {/* Quote Card */}
      <QuoteCard />

      {/* Description */}
      <Text style={styles.description}>
        Ye app aapko daily naam jap karne me madad karta hai,
        tracking aur reminders ke saath.
      </Text>

      {/* Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate(UserDetails)}
      >
        <Text style={styles.buttonText}>Get Started 🙏</Text>
      </TouchableOpacity>

    </View>
  );
}