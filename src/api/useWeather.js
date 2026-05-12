import { ref } from "vue";

/**
 * Simple Weather Composable (NO API)
 * Static / demo only
 */
export function useWeather() {
  const weather = ref({
    location: "Butuan City",
    temperature: 29,
    condition: "Partly Cloudy",
    humidity: 70,
    windSpeed: 12,
  });

  const loading = ref(false);
  const error = ref(null);

  const refreshWeather = () => {
    loading.value = true;

    setTimeout(() => {
      // mock update
      weather.value = {
        location: "Butuan City",
        temperature: Math.floor(Math.random() * 5) + 28,
        condition: "Sunny",
        humidity: 65,
        windSpeed: 10,
      };

      loading.value = false;
    }, 1000);
  };

  return {
    weather,
    loading,
    error,
    refreshWeather,
  };
}
