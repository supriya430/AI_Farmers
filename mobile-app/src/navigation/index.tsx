import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../features/home/HomeScreen';
import CropAdvisoryScreen from '../features/crop-advisory/CropAdvisoryScreen';
import WeatherScreen from '../features/weather/WeatherScreen';
import SoilScreen from '../features/soil/SoilListScreen';
import SettingsScreen from '../features/profile/SettingsScreen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styled from 'styled-components/native';

const RootStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function Tabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Crop Advisory" component={CropAdvisoryScreen} />
      <Tab.Screen name="Weather" component={WeatherScreen} />
      <Tab.Screen name="Soil Health" component={SoilScreen} />
      <Tab.Screen name="Profile" component={SettingsScreen} options={{ title: 'Settings' }} />
    </Tab.Navigator>
  );
}

function Splash() {
  return (
    <Center />
  );
}
const Center = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
`;

function OnboardingLazy({ navigation }: any) {
  const [Comp, setComp] = useState<any>(null);
  useEffect(() => {
    import('../features/onboarding/Onboarding').then(m => setComp(() => m.default));
  }, []);
  if (!Comp) return <Splash />;
  return <Comp navigation={navigation} />;
}

export default function AppNavigator() {
  const [initialRoute, setInitialRoute] = useState<'Onboarding' | 'Main' | null>(null);

  useEffect(() => {
    const init = async () => {
      const v = await AsyncStorage.getItem('aifarmers:onboarded');
      setInitialRoute(v ? 'Main' : 'Onboarding');
    };
    init();
  }, []);

  if (!initialRoute) return <Splash />;

  return (
    <RootStack.Navigator screenOptions={{ headerShown: false }} initialRouteName={initialRoute}>
      <RootStack.Screen name="Onboarding" component={OnboardingLazy} />
      <RootStack.Screen name="Main" component={Tabs} />
    </RootStack.Navigator>
  );
}
