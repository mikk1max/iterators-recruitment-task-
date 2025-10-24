import { fetchWeatherForecast } from '@/services/weatherApi';
import { createAsyncThunk } from '@reduxjs/toolkit';

export const loadWeather = createAsyncThunk(
  'weather/loadWeather',
  async ({ lat, lon }: { lat: number; lon: number }) => {
    const { forecasts, cityName } = await fetchWeatherForecast(lat, lon);
    return { forecasts, cityName, lat, lon };
  }
);
