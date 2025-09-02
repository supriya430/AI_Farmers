export type Crop = { id: string; name: string };

export type Advisory = {
  cropId: string;
  stage: 'Sowing' | 'Vegetative' | 'Flowering' | 'Maturity';
  irrigation: string;
  fertilizer: string;
  pests: string[];
  tips: string[];
};

export type CurrentWeather = {
  location: { lat: number; lon: number };
  temperature: number;
  humidity: number;
  windSpeed: number;
  precipitation: number;
  description: string;
};

export type ForecastDay = {
  day: number;
  tMin: number;
  tMax: number;
  pop: number; // precipitation probability %
  wind: number;
};

export type AgMetrics = {
  soilMoistureIndex: number;
  evapotranspiration: number;
  gdd: number;
  frostRisk: boolean;
};

export type SoilTest = {
  date: string;
  pH: number;
  npk: { N: number; P: number; K: number };
  organicMatter: number;
  moisture: number;
};

export type SoilProfile = {
  id: string;
  name: string;
  coords?: { lat: number; lon: number };
  soilType?: 'Clay' | 'Sandy' | 'Loam' | 'Silt';
  tests?: SoilTest[];
  latest?: SoilTest;
};

export type SoilRecommendation = {
  cropId: string;
  actions: string[];
  summary: string;
};
