import { Advisory, Crop } from '../../types';

export const CROPS: Crop[] = [
  { id: 'rice', name: 'Rice' },
  { id: 'wheat', name: 'Wheat' },
  { id: 'corn', name: 'Corn' },
  { id: 'soybeans', name: 'Soybeans' },
  { id: 'cotton', name: 'Cotton' },
  { id: 'vegetables', name: 'Vegetables' }
];

export async function getCrops(): Promise<Crop[]> {
  await delay();
  return CROPS;
}

export async function getCropAdvisory(cropId: string): Promise<Advisory> {
  await delay();
  const stage = ['Sowing', 'Vegetative', 'Flowering', 'Maturity'][Math.floor(Math.random() * 4)] as Advisory['stage'];
  const npk: Record<string, string> = {
    rice: '120-60-40',
    wheat: '100-50-50',
    corn: '130-60-40',
    soybeans: '20-60-40',
    cotton: '100-50-50',
    vegetables: '80-40-40'
  };
  return {
    cropId,
    stage,
    irrigation: stage === 'Sowing' ? 'Light irrigation every 2-3 days' : 'Irrigate every 5-7 days',
    fertilizer: `Apply NPK ${npk[cropId] ?? '80-40-40'} kg/ha`,
    pests: ['Aphids', 'Stem borers', 'Rust'].slice(0, 1 + Math.floor(Math.random() * 2)),
    tips: [
      'Weed regularly to reduce competition',
      'Monitor soil moisture using finger test',
      'Use mulching to conserve moisture'
    ]
  };
}

function delay(ms = 400) {
  return new Promise(res => setTimeout(res, ms));
}
