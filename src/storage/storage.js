import AsyncStorage from '@react-native-async-storage/async-storage';

export const saveUser = async (data) => {
  await AsyncStorage.setItem('USER', JSON.stringify(data));
};

export const getUser = async () => {
  const res = await AsyncStorage.getItem('USER');
  return res ? JSON.parse(res) : null;
};

export const saveProgress = async (data) => {
  await AsyncStorage.setItem('PROGRESS', JSON.stringify(data));
};

export const getProgress = async () => {
  const res = await AsyncStorage.getItem('PROGRESS');
  return res ? JSON.parse(res) : null;
};