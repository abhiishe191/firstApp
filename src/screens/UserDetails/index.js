import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import styles from './styles';

export default function UserDetails({ navigation }) {
  const [name, setName] = useState('');
  const [gender, setGender] = useState('');

  const handleNext = () => {
    if (!name || !gender) {
      alert('Please fill all details 🙏');
      return;
    }

    console.log({ name, gender });
    navigation.navigate('NaamSelection');
  };

  return (
    <View style={styles.container}>

      {/* Title */}
      <Text style={styles.title}>Tell Us About You 🙏</Text>

      {/* Name Input */}
      <TextInput
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      {/* Gender Selection */}
      <Text style={styles.label}>Select Gender</Text>

      <View style={styles.genderContainer}>
        <TouchableOpacity
          style={[
            styles.genderButton,
            gender === 'Male' && styles.selected,
          ]}
          onPress={() => setGender('Male')}
        >
          <Text style={styles.genderText}>Male</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.genderButton,
            gender === 'Female' && styles.selected,
          ]}
          onPress={() => setGender('Female')}
        >
          <Text style={styles.genderText}>Female</Text>
        </TouchableOpacity>
      </View>

      {/* Next Button */}
      <TouchableOpacity style={styles.button} onPress={handleNext}>
        <Text style={styles.buttonText}>Continue ➡️</Text>
      </TouchableOpacity>

    </View>
  );
}