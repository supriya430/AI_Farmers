import AsyncStorage from '@react-native-async-storage/async-storage';
import { SoilProfile, SoilRecommendation, SoilTest } from '../../types';

const KEY = 'aifarmers:soil:profiles';

export async function listSoilProfiles(): Promise<SoilProfile[]> {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? (JSON.parse(raw) as SoilProfile[]) : [];
}

export async function saveSoilProfile(profile: SoilProfile): Promise<void> {
  const profiles = await listSoilProfiles();
  const idx = profiles.findIndex(p => p.id === profile.id);
  if (idx >= 0) profiles[idx] = profile;
  else profiles.push(profile);
  await AsyncStorage.setItem(KEY, JSON.stringify(profiles));
}

export async function addSoilTest(profileId: string, test: SoilTest): Promise<void> {
  const profiles = await listSoilProfiles();
  const p = profiles.find(x => x.id === profileId);
  if (!p) return;
  p.tests = [test, ...(p.tests ?? [])];
  p.latest = test;
  await AsyncStorage.setItem(KEY, JSON.stringify(profiles));
}

export async function getSoilRecommendations(profile: SoilProfile, cropId: string): Promise<SoilRecommendation> {
  const pH = profile.latest?.pH ?? 6.5;
  const npk = profile.latest?.npk ?? { N: 0, P: 0, K: 0 };
  const actions: string[] = [];
  if (pH < 6) actions.push('Apply lime to raise pH');
  if (pH > 7.5) actions.push('Apply gypsum to lower pH');
  if (npk.N < 50) actions.push('Add Urea to increase Nitrogen');
  if (npk.P < 30) actions.push('Add DAP to increase Phosphorus');
  if (npk.K < 30) actions.push('Add MOP to increase Potassium');
  if (!actions.length) actions.push('Soil is balanced. Maintain with organic compost.');
  return {
    cropId,
    actions,
    summary: `Target NPK for ${cropId} is ~100-50-50 kg/ha. Adjust based on test results.`
  };
}
