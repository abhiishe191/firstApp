import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    alignItems: 'center',
  },

  header: {
    alignItems: 'center',
    marginBottom: 20,
  },

  title: {
    fontSize: 28,
    color: '#c084fc',
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#ddd',
    marginTop: 5,
  },

  malaWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 30,
  },

  centerText: {
    position: 'absolute',
    alignItems: 'center',
  },

  tap: {
    color: '#fff',
    fontSize: 16,
  },

  count: {
    color: '#c084fc',
    fontSize: 26,
    marginTop: 5,
  },

  statsCard: {
    width: '90%',
    backgroundColor: 'rgba(255,255,255,0.08)',
    padding: 20,
    borderRadius: 20,
    marginTop: 10,
  },

  cardTitle: {
    color: '#c084fc',
    marginBottom: 10,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 5,
  },

  value: {
    color: '#fff',
    fontSize: 20,
  },

  label: {
    color: '#aaa',
  },

  bottom: {
    position: 'absolute',
    bottom: 40,
    width: '90%',
  },

  journey: {
    color: '#c084fc',
    marginBottom: 10,
  },

  progressBar: {
    height: 8,
    backgroundColor: '#333',
    borderRadius: 10,
  },

  progressFill: {
    height: 8,
    backgroundColor: '#c084fc',
    borderRadius: 10,
  },

  quote: {
    color: '#bbb',
    marginTop: 10,
    textAlign: 'center',
  },
});