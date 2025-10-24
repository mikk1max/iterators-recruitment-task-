import { BASE_URL } from "@/constants/links";
import { DailyForecast, WeatherDetails } from "@/models/Weather";
import axios from "axios";

const API_KEY = process.env.EXPO_PUBLIC_OPEN_WEATHER_API_KEY;

const aggregateHourlyToDaily = (hourlyData: any[]): DailyForecast[] => {
  const dailyMap = new Map<string, any[]>();
  const result: DailyForecast[] = [];

  hourlyData.forEach((item) => {
    const dateKey = new Date(item.dt * 1000).toLocaleDateString("en-US");
    if (!dailyMap.has(dateKey)) {
      dailyMap.set(dateKey, []);
    }
    dailyMap.get(dateKey)!.push(item);
  });

  for (const [dateKey, dayData] of dailyMap.entries()) {
    if (result.length >= 7) break;

    const temps = dayData.map((d) => d.main.temp);

    const avgHumidity =
      dayData.reduce((sum, d) => sum + d.main.humidity, 0) / dayData.length;
    const avgPressure =
      dayData.reduce((sum, d) => sum + d.main.pressure, 0) / dayData.length;

    // Konwersja m/s na km/h ( * 3.6 )
    const avgWindSpeed =
      dayData.reduce((sum, d) => sum + d.wind.speed * 3.6, 0) / dayData.length;

    const tempDay = Math.max(...temps);
    const tempNight = Math.min(...temps);

    // Wybór opisu z pomiaru w okolicach południa
    const dayMeasurement =
      dayData.find(
        (d) =>
          new Date(d.dt * 1000).getHours() >= 12 &&
          new Date(d.dt * 1000).getHours() <= 15
      ) ||
      dayData[Math.floor(dayData.length / 2)] ||
      dayData[0];

    result.push({
      dt: dayData[0].dt,
      date: new Date(dayData[0].dt * 1000).toLocaleDateString("pl-PL", {
        weekday: "long",
        day: "numeric",
        month: "short",
      }),
      tempDay: tempDay,
      tempNight: tempNight,
      description: dayMeasurement.weather[0].description,
      icon: dayMeasurement.weather[0].icon,
      details: {
        humidity: Math.round(avgHumidity),
        windSpeed: Math.round(avgWindSpeed),
        pressure: Math.round(avgPressure),
      } as WeatherDetails,
    });
  }

  // Zwracamy 5 dni (tyle zapewnia darmowy endpoint)
  return result.slice(0, 5);
};

/**
 * Pobiera prognozę pogody dla podanych współrzędnych.
 */
export const fetchWeatherForecast = async (
  lat: number,
  lon: number
): Promise<{ forecasts: DailyForecast[]; cityName: string }> => {
  const url = `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=metric&lang=pl&appid=${API_KEY}`;

  try {
    const response = await axios.get(url);

    const cityName = response.data.city.name || "Nieznane Miasto";
    const hourlyData = response.data.list;
    const forecasts = aggregateHourlyToDaily(hourlyData);

    return { forecasts, cityName };
  } catch (error) {
    console.error("Błąd pobierania prognozy (5-dniowej):", error);
    throw new Error(
      "Nie udało się pobrać prognozy pogody. Sprawdź połączenie lub klucz API."
    );
  }
};
