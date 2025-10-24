import { store } from "@/store/store";
import { Stack } from "expo-router";
import React from "react";
import { Provider } from "react-redux";

const globalHeaderStyle = {
  headerStyle: { backgroundColor: "white" },
  headerTintColor: "black",
};

export default function RootLayout() {
  return (
    <Provider store={store}>
      <Stack>
        <Stack.Screen
          name="index"
          options={{
            title: "Prognoza Pogody",
            ...globalHeaderStyle,
          }}
        />
        <Stack.Screen
          name="[dt]"
          options={{
            title: "Szczegóły Dnia",
            ...globalHeaderStyle,
            headerBackTitle: "Wstecz",
          }}
        />
      </Stack>
    </Provider>
  );
}
