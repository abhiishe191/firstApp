import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF5E1',
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    paddingVertical: 40,
  },

  topContainer: {
    alignItems: 'center',
    marginTop: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FF6A00',
  },

  subtitle: {
    fontSize: 14,
    color: '#555',
    marginTop: 5,
  },

  imageContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },

  image: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
  },

  description: {
    textAlign: 'center',
    fontSize: 14,
    color: '#444',
    marginHorizontal: 10,
  },

  button: {
    backgroundColor: '#FF6A00',
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 20,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});