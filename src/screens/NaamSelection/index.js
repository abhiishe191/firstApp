import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import styles from './styles';

const NAAMS = [
  'Radhe Krishna',
  'Om Namah Shivaya',
  'Gayatri Mantra',
  'Hare Krishna',
  'Shri Ram Jai Ram',
];

export default function NaamSelection({ navigation }) {
  const [search, setSearch] = useState('');
  const [selectedNaam, setSelectedNaam] = useState('');
  const [customNaam, setCustomNaam] = useState('');

  const filteredNaams = NAAMS.filter(item =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  const handleContinue = () => {
    const naam = customNaam || selectedNaam;

    if (!naam) {
      alert('Please select or enter a naam 🙏');
      return;
    }

    console.log('Selected Naam:', naam);

    // next screen
    // navigation.navigate('Counter');
  };

  const renderItem = ({ item }) => {
    const isSelected = selectedNaam === item;

    return (
      <TouchableOpacity
        style={[styles.card, isSelected && styles.selectedCard]}
        onPress={() => {
          setSelectedNaam(item);
          setCustomNaam('');
        }}
      >
        <Text style={[styles.cardText, isSelected && styles.selectedText]}>
          {item}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>

      {/* Title */}
      <Text style={styles.title}>Choose Your Naam 📿</Text>

      {/* Search */}
      <TextInput
        placeholder="Search naam..."
        value={search}
        onChangeText={setSearch}
        style={styles.input}
      />

      {/* List */}
      <FlatList
        data={filteredNaams}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />

      {/* Custom Input */}
      <TextInput
        placeholder="Or enter your own naam..."
        value={customNaam}
        onChangeText={text => {
          setCustomNaam(text);
          setSelectedNaam('');
        }}
        style={styles.input}
      />

      {/* Button */}
      <TouchableOpacity style={styles.button} onPress={handleContinue}>
        <Text style={styles.buttonText}>Continue ➡️</Text>
      </TouchableOpacity>

    </View>
  );
}