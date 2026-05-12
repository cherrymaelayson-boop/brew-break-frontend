<template>
  <header
    class="w-full top-0 px-6 py-4 flex items-center justify-between
    bg-white/10 backdrop-blur-xs shadow-md font-mono"
  >
    <!-- Title -->
    <h1 class="text-xl font-bold text-white drop-shadow-md">
      {{ title }}
    </h1>

    <!-- Weather -->
    <div class="flex items-center gap-3 text-lg">
      <span
        v-if="loading"
        class="text-yellow-300 animate-pulse"
      >
        ...
      </span>

      <span
        v-if="error"
        class="text-red-400"
      >
        Error: {{ error }}
      </span>

      <div
        v-if="weatherData && weatherInfo"
        class="flex items-center gap-2"
      >
        <span class="font-extrabold text-white">
          Today's Weather:
        </span>

        <span class="font-semibold text-green-300">
          {{ weatherData.location.name }}
        </span>

        <span class="font-bold text-orange-700">
          {{ celsiusToFahrenheit(weatherData.current.temperature) }}°F
        </span>

        <span :class="font-semibold `${weatherInfo.color}`">
          {{ weatherInfo.main }} ({{ weatherInfo.description }})
        </span>

        <span
          class="text-3xl"
          role="img"
          :aria-label="weatherInfo.description"
        >
          {{ weatherInfo.icon }}
        </span>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import { useWeather}  from "@/api/useWeather";

/* Weather Hook */
const { weatherData, loading, error } = useWeather("Butuan");

/* Route */
const route = useRoute();

/* Route Titles */
const routeTitles = {
  "/staff/dashboard": "Dashboard",
  "/admin/dashboard": "Admin Dashboard",
  "/staff/notification": "Notification",
  "/attendance": "Attendance",
  "/staff/leave-request": "Leave Requests",
  "/staff-payroll": "Staff Payroll",
  "/file-leave": "File Leave",
  "/staff/profile": "Profile",
  "/admin/payroll": "Staff Payroll",
  "/admin/staffs": "Staffs",
  "/admin/requests": "Leave Requests",
};

/* Page Title */
const title = computed(() => {
  return routeTitles[route.path] || "Notification";
});

/* Weather Code Mapping */
const getWeatherInfo = (code) => {
  const weatherMap = {
    0: { main: "Clear", description: "Clear sky", icon: "☀️", color: "text-yellow-400" },
    1: { main: "Clear", description: "Mainly clear", icon: "🌤️", color: "text-yellow-300" },
    2: { main: "Clouds", description: "Partly cloudy", icon: "⛅", color: "text-gray-300" },
    3: { main: "Clouds", description: "Overcast", icon: "☁️", color: "text-gray-300" },
    45: { main: "Mist", description: "Foggy", icon: "🌫️", color: "text-gray-200" },
    48: { main: "Mist", description: "Depositing rime fog", icon: "🌫️", color: "text-gray-200" },
    51: { main: "Drizzle", description: "Light drizzle", icon: "🌦️", color: "text-blue-300" },
    53: { main: "Drizzle", description: "Moderate drizzle", icon: "🌦️", color: "text-blue-300" },
    55: { main: "Drizzle", description: "Dense drizzle", icon: "🌧️", color: "text-blue-300" },
    61: { main: "Rain", description: "Slight rain", icon: "🌧️", color: "text-blue-400" },
    63: { main: "Rain", description: "Moderate rain", icon: "🌧️", color: "text-blue-400" },
    65: { main: "Rain", description: "Heavy rain", icon: "🌧️", color: "text-blue-500" },
    71: { main: "Snow", description: "Slight snow", icon: "🌨️", color: "text-white" },
    73: { main: "Snow", description: "Moderate snow", icon: "❄️", color: "text-white" },
    75: { main: "Snow", description: "Heavy snow", icon: "❄️", color: "text-white" },
    77: { main: "Snow", description: "Snow grains", icon: "🌨️", color: "text-white" },
    80: { main: "Rain", description: "Slight rain showers", icon: "🌦️", color: "text-blue-400" },
    81: { main: "Rain", description: "Moderate rain showers", icon: "🌧️", color: "text-blue-400" },
    82: { main: "Rain", description: "Violent rain showers", icon: "⛈️", color: "text-blue-500" },
    85: { main: "Snow", description: "Slight snow showers", icon: "🌨️", color: "text-white" },
    86: { main: "Snow", description: "Heavy snow showers", icon: "❄️", color: "text-white" },
    95: { main: "Thunderstorm", description: "Thunderstorm", icon: "⛈️", color: "text-purple-400" },
    96: { main: "Thunderstorm", description: "Thunderstorm with hail", icon: "⛈️", color: "text-purple-400" },
    99: { main: "Thunderstorm", description: "Thunderstorm with heavy hail", icon: "⛈️", color: "text-purple-500" },
  };

  return weatherMap[code] || {
    main: "Unknown",
    description: "Unknown conditions",
    icon: "🌡️",
    color: "text-white",
  };
};

/* Weather Info */
const weatherCode = computed(() => weatherData?.current?.weatherCode);
const weatherInfo = computed(() =>
  weatherCode.value !== undefined
    ? getWeatherInfo(weatherCode.value)
    : null
);

/* Celsius to Fahrenheit */
const celsiusToFahrenheit = (celsius) => {
  return ((celsius * 9) / 5 + 32).toFixed(1);
};
</script>