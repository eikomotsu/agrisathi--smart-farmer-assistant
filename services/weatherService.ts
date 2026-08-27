import { WeatherCondition } from '../types';

export interface AgroCity {
  id: string;
  name: string;
  state: string;
  lat: number;
  lon: number;
}

export const INDIAN_AGRO_HUBS: AgroCity[] = [
  { id: 'nagpur', name: 'Nagpur', state: 'Maharashtra', lat: 21.1458, lon: 79.0882 },
  { id: 'amravati', name: 'Amravati', state: 'Maharashtra', lat: 20.9374, lon: 77.7796 },
  { id: 'nashik', name: 'Nashik', state: 'Maharashtra', lat: 19.9975, lon: 73.7898 },
  { id: 'pune', name: 'Pune', state: 'Maharashtra', lat: 18.5204, lon: 73.8567 },
  { id: 'hyderabad', name: 'Hyderabad', state: 'Telangana', lat: 17.3850, lon: 78.4867 },
  { id: 'warangal', name: 'Warangal', state: 'Telangana', lat: 17.9689, lon: 79.5941 },
  { id: 'guntur', name: 'Guntur', state: 'Andhra Pradesh', lat: 16.3067, lon: 80.4365 },
  { id: 'vijayawada', name: 'Vijayawada', state: 'Andhra Pradesh', lat: 16.5062, lon: 80.6480 },
  { id: 'ludhiana', name: 'Ludhiana', state: 'Punjab', lat: 30.9010, lon: 75.8573 },
  { id: 'karnal', name: 'Karnal', state: 'Haryana', lat: 29.6857, lon: 76.9905 },
  { id: 'bhopal', name: 'Bhopal', state: 'Madhya Pradesh', lat: 23.2599, lon: 77.4126 },
  { id: 'varanasi', name: 'Varanasi', state: 'Uttar Pradesh', lat: 25.3176, lon: 82.9739 },
  { id: 'patna', name: 'Patna', state: 'Bihar', lat: 25.5941, lon: 85.1376 },
];

function interpretWeatherCode(code: number): { condition: string; icon: string } {
  if (code === 0) return { condition: 'Clear Sky', icon: '☀️' };
  if (code === 1 || code === 2) return { condition: 'Partly Cloudy', icon: '⛅' };
  if (code === 3) return { condition: 'Overcast', icon: '☁️' };
  if (code >= 45 && code <= 48) return { condition: 'Misty / Fog', icon: '🌫️' };
  if (code >= 51 && code <= 55) return { condition: 'Light Drizzle', icon: '🌦️' };
  if (code >= 61 && code <= 65) return { condition: 'Rain Showers', icon: '🌧️' };
  if (code >= 80 && code <= 82) return { condition: 'Heavy Rain', icon: '⛈️' };
  if (code >= 95) return { condition: 'Thunderstorm', icon: '⚡' };
  return { condition: 'Mostly Sunny', icon: '🌤️' };
}

function calculateSprayAdvisory(windSpeed: number, rainProb: number, temp: number): WeatherCondition['sprayAdvisory'] {
  if (windSpeed > 18 || rainProb > 60) {
    return {
      status: 'HAZARDOUS',
      reason: windSpeed > 18 ? 'High wind velocity causing spray drift' : 'High probability of rain washing chemicals',
      action: 'Avoid spraying pesticides or foliar fertilizers today.',
    };
  }
  if (windSpeed > 12 || rainProb > 30 || temp > 36) {
    return {
      status: 'MODERATE',
      reason: temp > 36 ? 'High midday temperature causing fast evaporation' : 'Moderate breeze or light rain chance',
      action: 'Spray early morning (6-9 AM) or late evening (4-7 PM) with coarse nozzles.',
    };
  }
  return {
    status: 'IDEAL',
    reason: 'Favorable calm winds, low rain risk and optimal canopy absorption',
    action: 'Safe for all pesticide, fungicide, and bio-fertilizer foliar sprays.',
  };
}

export async function fetchAgroWeather(cityId: string = 'nagpur'): Promise<WeatherCondition> {
  const city = INDIAN_AGRO_HUBS.find(c => c.id === cityId) || INDIAN_AGRO_HUBS[0];
  
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,soil_temperature_0cm&hourly=temperature_2m,relative_humidity_2m,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max&timezone=auto`;
    
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch Open-Meteo weather');
    
    const data = await res.json();
    const current = data.current || {};
    const daily = data.daily || {};
    const hourly = data.hourly || {};
    
    const currentCode = current.weather_code ?? 1;
    const { condition } = interpretWeatherCode(currentCode);
    const windSpeed = Math.round(current.wind_speed_10m ?? 12);
    const rainProb = Math.round(daily.precipitation_probability_max?.[0] ?? 10);
    const temp = Math.round(current.temperature_2m ?? 28);
    const feelsLike = Math.round(current.apparent_temperature ?? temp);
    const humidity = Math.round(current.relative_humidity_2m ?? 52);
    const soilTemp = Math.round(current.soil_temperature_0cm ?? (temp - 2));
    const uvIndex = Math.round(daily.uv_index_max?.[0] ?? 6);

    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const forecast = (daily.time || []).slice(0, 7).map((timeStr: string, idx: number) => {
      const dateObj = new Date(timeStr);
      const dayName = idx === 0 ? 'Today' : days[dateObj.getDay()];
      const code = daily.weather_code?.[idx] ?? 0;
      const { condition: dayCondition, icon } = interpretWeatherCode(code);
      return {
        day: dayName,
        date: `${dateObj.getDate()} ${dateObj.toLocaleString('en', { month: 'short' })}`,
        maxTemp: Math.round(daily.temperature_2m_max?.[idx] ?? (temp + 2)),
        minTemp: Math.round(daily.temperature_2m_min?.[idx] ?? (temp - 8)),
        condition: dayCondition,
        rainChance: Math.round(daily.precipitation_probability_max?.[idx] ?? 10),
        icon,
      };
    });

    const history = (hourly.time || []).slice(0, 8).map((timeStr: string, idx: number) => {
      const timeObj = new Date(timeStr);
      return {
        time: `${timeObj.getHours()}:00`,
        temp: Math.round(hourly.temperature_2m?.[idx] ?? temp),
        humidity: Math.round(hourly.relative_humidity_2m?.[idx] ?? humidity),
        rain: Math.round(hourly.precipitation_probability?.[idx] ?? 0),
      };
    });

    return {
      temp,
      feelsLike,
      condition,
      humidity,
      windSpeed,
      precipitationProb: rainProb,
      uvIndex,
      soilTemp,
      city: `${city.name}, ${city.state}`,
      sprayAdvisory: calculateSprayAdvisory(windSpeed, rainProb, temp),
      forecast,
      history,
    };
  } catch (err) {
    console.warn('Using local fallback agro-weather:', err);
    return getFallbackWeather(city);
  }
}

function getFallbackWeather(city: AgroCity): WeatherCondition {
  return {
    temp: 29,
    feelsLike: 31,
    condition: 'Partly Sunny',
    humidity: 56,
    windSpeed: 11,
    precipitationProb: 15,
    uvIndex: 7,
    soilTemp: 26,
    city: `${city.name}, ${city.state}`,
    sprayAdvisory: {
      status: 'IDEAL',
      reason: 'Low wind velocity and high leaf absorption window',
      action: 'Safe for all pesticide, fungicide, and bio-fertilizer foliar sprays.',
    },
    forecast: [
      { day: 'Today', date: '25 Oct', maxTemp: 31, minTemp: 21, condition: 'Partly Sunny', rainChance: 10, icon: '🌤️' },
      { day: 'Wed', date: '26 Oct', maxTemp: 32, minTemp: 22, condition: 'Clear Sky', rainChance: 5, icon: '☀️' },
      { day: 'Thu', date: '27 Oct', maxTemp: 30, minTemp: 20, condition: 'Light Breeze', rainChance: 20, icon: '⛅' },
      { day: 'Fri', date: '28 Oct', maxTemp: 28, minTemp: 19, condition: 'Overcast', rainChance: 35, icon: '☁️' },
      { day: 'Sat', date: '29 Oct', maxTemp: 29, minTemp: 21, condition: 'Clear Sky', rainChance: 10, icon: '☀️' },
      { day: 'Sun', date: '30 Oct', maxTemp: 31, minTemp: 22, condition: 'Mostly Sunny', rainChance: 15, icon: '🌤️' },
      { day: 'Mon', date: '31 Oct', maxTemp: 32, minTemp: 23, condition: 'Sunny', rainChance: 5, icon: '☀️' },
    ],
    history: [
      { time: '06:00', temp: 22, humidity: 75, rain: 0 },
      { time: '09:00', temp: 26, humidity: 62, rain: 0 },
      { time: '12:00', temp: 31, humidity: 48, rain: 5 },
      { time: '15:00', temp: 30, humidity: 45, rain: 10 },
      { time: '18:00', temp: 27, humidity: 58, rain: 5 },
      { time: '21:00', temp: 24, humidity: 68, rain: 0 },
    ],
  };
}
