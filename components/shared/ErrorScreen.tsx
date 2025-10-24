import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

interface ErrorScreenProps {
  title: string;
  details: string;
  onRetry: () => void;
}

export default function ErrorScreen({
  title,
  details,
  onRetry,
}: ErrorScreenProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🙁</Text>
      <Text style={styles.titleText}>{title}</Text>
      <Text style={styles.detailsText}>{details}</Text>
      <View style={styles.buttonContainer}>
        <Button title="Spróbuj ponownie" onPress={onRetry} color="black" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  icon: {
    fontSize: 60,
    marginBottom: 20,
  },
  titleText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#d9534f',
    textAlign: 'center',
    marginBottom: 10,
  },
  detailsText: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    marginBottom: 30,
  },
  buttonContainer: {
    width: '60%',
  },
});
