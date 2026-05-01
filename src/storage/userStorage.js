import AsyncStorage from '@react-native-async-storage/async-storage';

export const saveUser = async (data) => {
  await AsyncStorage.setItem('USER', JSON.stringify(data));
};

export const getUser = async () => {
  const res = await AsyncStorage.getItem('USER');
  return res ? JSON.parse(res) : null;
};