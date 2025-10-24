import { WeatherState } from "@/models/Weather";
import { createSlice } from "@reduxjs/toolkit";
import { loadWeather } from "./operations";

const initialState: WeatherState = {
  city: "",
  latitude: null,
  longitude: null,
  forecasts: [],
  isLoading: false,
  error: null,
};

const weatherSlice = createSlice({
  name: "weather",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadWeather.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loadWeather.fulfilled, (state, action) => {
        state.isLoading = false;
        state.forecasts = action.payload.forecasts;
        state.city = action.payload.cityName;
        state.latitude = action.payload.lat;
        state.longitude = action.payload.lon;
      })
      .addCase(loadWeather.rejected, (state, action) => {
        state.isLoading = false;
        state.error =
          action.error.message ||
          "Wystąpił nieznany błąd podczas pobierania pogody.";
        state.forecasts = [];
      });
  },
});

export const { clearError } = weatherSlice.actions;

export default weatherSlice.reducer;
