import ForecastListItem from '@/components/ForecastListItem';
import ErrorScreen from '@/components/shared/ErrorScreen';
import LoadingScreen from '@/components/shared/LoadingScreen';
import { useLocation } from '@/hooks/useCurrentLocation';
import { DailyForecast } from '@/models/Weather';
import { loadWeather } from '@/store/operations';
import {
  selectCity,
  selectForecasts,
  selectIsLoading,
  selectWeatherError,
} from '@/store/selectors';
import { AppDispatch } from '@/store/store';
import { clearError } from '@/store/weatherSlice';
import { router } from 'expo-router';
import React, { useCallback, useEffect } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

export default function HomeScreen() {
  const dispatch = useDispatch<AppDispatch>();

  const forecasts = useSelector(selectForecasts);
  const isLoading = useSelector(selectIsLoading);
  const error = useSelector(selectWeatherError);
  const city = useSelector(selectCity);

  const { location, error: locationError, refetchLocation } = useLocation();

  useEffect(() => {
    if (location) {
      dispatch(loadWeather({ lat: location.lat, lon: location.lon }));
    }
  }, [location, dispatch]);

  const handlePressForecast = (forecast: DailyForecast) => {
    router.push({
      pathname: `/[dt]`,
      params: {
        dt: forecast.dt.toString(),
        forecastData: JSON.stringify(forecast),
      },
    });
  };

  const handleRetry = useCallback(() => {
    if (error) {
      dispatch(clearError());
    }
    if (locationError) {
      refetchLocation();
    } else if (location && !locationError) {
      dispatch(loadWeather({ lat: location.lat, lon: location.lon }));
    }
  }, [dispatch, error, locationError, location, refetchLocation]);

  if (isLoading) {
    const loadingMessage = city
      ? `Ładowanie prognozy dla ${city}...`
      : 'Pobieranie twojej lokalizacji...';
    return <LoadingScreen message={loadingMessage} />;
  }

  const hasError = locationError || error;
  if (hasError) {
    const title = locationError ? 'Błąd Lokalizacji' : 'Błąd Pobierania Danych';
    const details =
      locationError ||
      error ||
      'Sprawdź połączenie internetowe lub ustawienia.';

    return (
      <ErrorScreen title={title} details={details} onRetry={handleRetry} />
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.cityTitle}>{city || 'Twoja lokalizacja'}</Text>
      <FlatList
        data={forecasts}
        keyExtractor={(item) => item.dt.toString()}
        renderItem={({ item }) => (
          <ForecastListItem
            forecast={item}
            onPress={() => handlePressForecast(item)}
          />
        )}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  cityTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginVertical: 15,
    textAlign: 'center',
    color: '#474747ff',
  },
  listContent: {
    paddingHorizontal: 10,
    paddingBottom: 10,
  },
});
