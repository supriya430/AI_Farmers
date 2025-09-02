import { AgMetrics, CurrentWeather, ForecastDay } from '../../types';

export async function getCurrentWeather(lat?: number, lon?: number): Promise<CurrentWeather> {
  await delay();
  const temp = 24 + rand(-4, 5);
  return {
    location: lat && lon ? { lat, lon } : { lat: 28.6139, lon: 77.2090 },
    temperature: round(temp, 1),
    humidity: 60 + rand(-10, 15),
    windSpeed: round(3 + Math.random() * 4, 1),
    precipitation: round(Math.max(0, Math.random() * 5 - 1), 1),
    description: ['Clear', 'Cloudy', 'Light rain', 'Partly cloudy'][rand(0, 3)]
  };
}

export async function getForecast(): Promise<ForecastDay[]> {
  await delay();
  return Array.from({ length: 7 }).map((_, i) => ({
    day: i,
    tMin: round(18 + rand(-3, 2), 1),
    tMax: round(30 + rand(-2, 3), 1),
    pop: Math.round(Math.random() * 100),
    wind: round(2 + Math.random() * 5, 1)
  }));
}

export async function getAgMetrics(): Promise<AgMetrics> {
  await delay();
  return {
    soilMoistureIndex: round(0.4 + Math.random() * 0.4, 2),
    evapotranspiration: round(3 + Math.random() * 2, 2),
    gdd: Math.round(120 + Math.random() * 60),
    frostRisk: Math.random() < 0.1
  };
}

function delay(ms = 400) {
  return new Promise(res => setTimeout(res, ms));
}
function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function round(n: number, d = 1) {
  const p = Math.pow(10, d);
  return Math.round(n * p) / p;
}
