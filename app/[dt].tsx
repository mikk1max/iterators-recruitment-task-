import DetailRow from "@/components/ui/DetailRow";
import { ICON_URL } from "@/constants/links";
import { DailyForecast } from "@/models/Weather";
import { useLocalSearchParams } from "expo-router";
import React, { useMemo } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function DetailsScreen() {
  const params = useLocalSearchParams();
  const { forecastData } = params;

  const forecast: DailyForecast | null = useMemo(() => {
    if (typeof forecastData === "string") {
      try {
        return JSON.parse(forecastData) as DailyForecast;
      } catch (e) {
        console.error("Błąd parsowania danych prognozy:", e);
      }
    }
    return null;
  }, [forecastData]);

  if (!forecast) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>
          Błąd 🙁. Nie udało się załadować danych szczegółowych prognozy.
        </Text>
        <Text style={styles.hintText}>
          Spróbuj wrócić do głównego ekranu i kliknąć ponownie.
        </Text>
      </View>
    );
  }

  const iconUrl = `${ICON_URL}/${forecast.icon}@2x.png`;

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.contentContainer}
    >
      <Text style={styles.title}>{forecast.date}</Text>

      <View style={styles.header}>
        <Image source={{ uri: iconUrl }} style={styles.weatherIcon} />
        <Text style={styles.description}>
          {forecast.description.toUpperCase()}
        </Text>
        <Text style={styles.mainTemp}>
          {Math.round(forecast.tempDay)}°C / {Math.round(forecast.tempNight)}°C
        </Text>
      </View>

      <View style={styles.detailsBox}>
        <DetailRow
          label="Wilgotność powietrza"
          value={`${forecast.details.humidity} %`}
          icon="💧"
        />
        <DetailRow
          label="Ciśnienie atmosferyczne"
          value={`${forecast.details.pressure} hPa`}
          icon="🌡"
        />
        <DetailRow
          label="Prędkość wiatru"
          value={`${Math.round(forecast.details.windSpeed)} km/h`}
          icon="💨"
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: "#fff",
  },
  contentContainer: {
    padding: 20,
  },
  header: {
    backgroundColor: "#808080ff",
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  weatherIcon: {
    width: 80,
    height: 80,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    color: "#333",
    textAlign: "center",
    marginBottom: 15,
  },
  description: {
    fontSize: 20,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 5,
    marginTop: 5,
  },
  mainTemp: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
  },
  detailsBox: {
    padding: 15,
    backgroundColor: "#f9f9f9",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#eee",
  },
  errorContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  errorText: {
    fontSize: 20,
    color: "red",
    textAlign: "center",
    marginBottom: 10,
  },
  hintText: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
  },
});
