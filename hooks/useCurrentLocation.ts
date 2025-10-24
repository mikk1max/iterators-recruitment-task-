import * as Device from "expo-device";
import * as Location from "expo-location";
import { useCallback, useEffect, useState } from "react";
import { Platform } from "react-native";

interface LocationData {
  lat: number;
  lon: number;
}

interface UseLocationResult {
  location: LocationData | null;
  error: string | null;
  refetchLocation: () => void;
}

export function useLocation(): UseLocationResult {
  const [location, setLocation] = useState<LocationData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [retryTrigger, setRetryTrigger] = useState(0);

  const getLocation = useCallback(async () => {
    setError(null);
    setLocation(null);

    if (Platform.OS === "android" && !Device.isDevice) {
      setError(
        "Geolokalizacja może nie działać w emulatorze. Uruchom na urządzeniu!"
      );
      return;
    }

    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setError(
          "Brak uprawnień do lokalizacji. Sprawdź ustawienia aplikacji."
        );
        return;
      }

      let position = await Location.getLastKnownPositionAsync();

      if (!position) {
        position = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
        });
      }

      const { latitude, longitude } = position.coords;
      setLocation({ lat: latitude, lon: longitude });
    } catch (err) {
      console.error("Błąd lokalizacji:", err);
      setError(
        "Nie udało się uzyskać współrzędnych GPS. Sprawdź, czy GPS jest włączony."
      );
    }
  }, []);

  const refetchLocation = useCallback(() => {
    setRetryTrigger((prev) => prev + 1);
  }, []);

  useEffect(() => {
    getLocation();
  }, [getLocation, retryTrigger]);

  return { location, error, refetchLocation };
}
