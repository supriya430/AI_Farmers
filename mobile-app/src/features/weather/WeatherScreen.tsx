import React from 'react';
import styled from 'styled-components/native';
import Card from '../../components/Card';
import { useQuery } from '@tanstack/react-query';
import { Weather } from '../../api/mock';
import Chart from '../../components/Chart';

export default function WeatherScreen() {
  const current = useQuery({ queryKey: ['weather','current'], queryFn: () => Weather.getCurrentWeather() });
  const forecast = useQuery({ queryKey: ['weather','forecast'], queryFn: Weather.getForecast });
  const ag = useQuery({ queryKey: ['weather','ag'], queryFn: Weather.getAgMetrics });

  return (
    <Container contentContainerStyle={{ padding: 16 }}>
      {current.data && (
        <Card title="Now">
          <Row>
            <Metric><Label>Temp</Label><Value>{current.data.temperature}°C</Value></Metric>
            <Metric><Label>Humidity</Label><Value>{current.data.humidity}%</Value></Metric>
            <Metric><Label>Wind</Label><Value>{current.data.windSpeed} m/s</Value></Metric>
            <Metric><Label>Rain</Label><Value>{current.data.precipitation} mm</Value></Metric>
          </Row>
        </Card>
      )}
      {!!forecast.data?.length && (
        <Card title="7-day Forecast (Max °C)">
          <Chart data={forecast.data.map(d => d.tMax)} />
        </Card>
      )}
      {ag.data && (
        <Card title="Ag Metrics">
          <P>Soil moisture index: {Math.round(ag.data.soilMoistureIndex*100)}%</P>
          <P>Evapotranspiration: {ag.data.evapotranspiration} mm/day</P>
          <P>GDD: {ag.data.gdd}</P>
          <P>Frost risk: {ag.data.frostRisk ? 'Yes' : 'No'}</P>
        </Card>
      )}
    </Container>
  );
}
const Container = styled.ScrollView`
  flex: 1;
  background-color: ${({theme}) => theme.colors.background};
`;
const Row = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: space-between;
`;
const Metric = styled.View`
  width: 48%;
  margin-bottom: 8px;
`;
const Label = styled.Text`
  color: ${({theme}) => theme.colors.muted};
  font-size: 12px;
`;
const Value = styled.Text`
  color: ${({theme}) => theme.colors.text};
  font-size: 18px;
  font-weight: 700;
`;
const P = styled.Text`
  color: ${({theme}) => theme.colors.text};
  margin-bottom: 4px;
`;
