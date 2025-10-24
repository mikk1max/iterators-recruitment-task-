import { ICON_URL } from '@/constants/links';
import { DailyForecast } from '@/models/Weather';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface ForecastListItemProps {
  forecast: DailyForecast;
  onPress: () => void;
}

export default function ForecastListItem({
  forecast,
  onPress,
}: ForecastListItemProps) {
  const iconUrl = `${ICON_URL}/${forecast.icon}@2x.png`;

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.leftColumn}>
        <Image source={{ uri: iconUrl }} style={styles.icon} />
        <View>
          <Text style={styles.dateText}>{forecast.date}</Text>
          <Text style={styles.descriptionText}>{forecast.description}</Text>
        </View>
      </View>

      <View style={styles.rightColumn}>
        <Text style={styles.tempDay}>{Math.round(forecast.tempDay)}°</Text>
        <Text style={styles.tempNight}>{Math.round(forecast.tempNight)}°</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    marginVertical: 5,
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  leftColumn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rightColumn: {
    alignItems: 'flex-end',
  },
  icon: {
    width: 50,
    height: 50,
    marginRight: 10,
  },
  dateText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  descriptionText: {
    fontSize: 14,
    color: '#666',
    textTransform: 'capitalize',
  },
  tempDay: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  tempNight: {
    fontSize: 14,
    color: '#555',
  },
});
