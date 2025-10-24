import { createSelector } from "@reduxjs/toolkit";
import { RootState } from "./store";

export const selectWeather = (state: RootState) => state.weather;

export const selectForecasts = createSelector(
  [selectWeather],
  (weather) => weather.forecasts
);

export const selectIsLoading = createSelector(
  [selectWeather],
  (weather) => weather.isLoading
);

export const selectCity = createSelector(
  [selectWeather],
  (weather) => weather.city
);

export const selectWeatherError = createSelector(
  [selectWeather],
  (weather) => weather.error
);
