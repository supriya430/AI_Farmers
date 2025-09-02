import React, { useState } from 'react';
import styled from 'styled-components/native';
import Card from '../../components/Card';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SettingsScreen() {
  const [units, setUnits] = useState<'metric'|'imperial'>('metric');
  const toggleUnits = async () => {
    const v = units === 'metric' ? 'imperial' : 'metric';
    setUnits(v as any);
    await AsyncStorage.setItem('aifarmers:units', v);
  };
  return (
    <Container contentContainerStyle={{ padding: 16 }}>
      <Card title="Preferences">
        <Row>
          <Label>Units</Label>
          <Chip onPress={toggleUnits}><ChipText>{units === 'metric' ? 'Metric (°C, mm)' : 'Imperial (°F, in)'}</ChipText></Chip>
        </Row>
      </Card>
    </Container>
  );
}
const Container = styled.ScrollView`
  flex: 1;
  background-color: ${({theme}) => theme.colors.background};
`;
const Row = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;
const Label = styled.Text`
  color: ${({theme}) => theme.colors.text};
  font-size: 16px;
`;
const Chip = styled.TouchableOpacity`
  padding: 8px 12px;
  background-color: ${({theme}) => theme.colors.secondary};
  border-radius: 16px;
`;
const ChipText = styled.Text`
  color: white;
`;
