import * as Location from 'expo-location';

export async function getCurrentLocation() {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== 'granted') {
    return null;
  }
  const loc = await Location.getCurrentPositionAsync({});
  return { lat: loc.coords.latitude, lon: loc.coords.longitude };
}
