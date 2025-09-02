import React, { useState } from 'react';
import styled from 'styled-components/native';
import Card from '../../components/Card';
import Loading from '../../components/Loading';
import PullToRefresh from '../../components/PullToRefresh';
import { useQuery } from '@tanstack/react-query';
import { Weather } from '../../api/mock';
import { Crops } from '../../api/mock';
import { Soil } from '../../api/mock';
import { getCurrentLocation } from '../../services/location';
import Chart from '../../components/Chart';

export default function HomeScreen() {
  const [refreshing, setRefreshing] = useState(false);

  const weatherQuery = useQuery({
    queryKey: ['weather', 'current'],
    queryFn: async () => {
      const coords = await getCurrentLocation();
      return Weather.getCurrentWeather(coords?.lat, coords?.lon);
    }
  });

  const forecastQuery = useQuery({
    queryKey: ['weather', 'forecast'],
    queryFn: Weather.getForecast
  });

  const advisoryQuery = useQuery({
    queryKey: ['advisory', 'wheat'],
    queryFn: () => Crops.getCropAdvisory('wheat')
  });

  const fieldsQuery = useQuery({
    queryKey: ['soil', 'profiles'],
    queryFn: Soil.listSoilProfiles
  });

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.all([
      weatherQuery.refetch(),
      forecastQuery.refetch(),
      advisoryQuery.refetch(),
      fieldsQuery.refetch()
    ]);
    setRefreshing(false);
  };

  if (weatherQuery.isLoading) return <Container><Loading /></Container>;

  return (
    <PullToRefresh refreshing={refreshing} onRefresh={onRefresh} contentContainerStyle={{ padding: 16 }}>
      <Title>Hello Farmer 👋</Title>
      <Subtitle>Here’s your daily overview</Subtitle>

      {weatherQuery.data && (
        <Card title="Current Weather">
          <Row>
            <Metric><Label>Temp</Label><Value>{weatherQuery.data.temperature}°C</Value></Metric>
            <Metric><Label>Humidity</Label><Value>{weatherQuery.data.humidity}%</Value></Metric>
            <Metric><Label>Wind</Label><Value>{weatherQuery.data.windSpeed} m/s</Value></Metric>
          </Row>
          {!!forecastQuery.data?.length && (
            <Chart data={forecastQuery.data.map(d => d.tMax)} />
          )}
        </Card>
      )}

      {advisoryQuery.data && (
        <Card title="Crop Advisory (Wheat)">
          <P><Bold>Stage:</Bold> {advisoryQuery.data.stage}</P>
          <P><Bold>Irrigation:</Bold> {advisoryQuery.data.irrigation}</P>
          <P><Bold>Fertilizer:</Bold> {advisoryQuery.data.fertilizer}</P>
          <P><Bold>Pests:</Bold> {advisoryQuery.data.pests.join(', ')}</P>
        </Card>
      )}

      <Card title="Soil Health">
        <P>{fieldsQuery.data && fieldsQuery.data.length > 0 ? `You have ${fieldsQuery.data.length} field(s) saved.` : 'No fields added yet.'}</P>
      </Card>
    </PullToRefresh>
  );
}

const Container = styled.View`
  flex: 1;
  background-color: ${({theme}) => theme.colors.background};
`;
const Title = styled.Text`
  font-size: 24px;
  font-weight: 800;
  color: ${({theme}) => theme.colors.text};
`;
const Subtitle = styled.Text`
  margin-top: 4px;
  color: ${({theme}) => theme.colors.muted};
  margin-bottom: 16px;
`;
const Row = styled.View`
  flex-direction: row;
  justify-content: space-between;
  margin-bottom: 8px;
`;
const Metric = styled.View`
  align-items: center;
  flex: 1;
`;
const Label = styled.Text`
  color: ${({theme}) => theme.colors.muted};
  font-size: 12px;
`;
const Value = styled.Text`
  color: ${({theme}) => theme.colors.text};
  font-size: 16px;
  font-weight: 700;
`;
const P = styled.Text`
  color: ${({theme}) => theme.colors.text};
  margin-bottom: 4px;
`;
const Bold = styled.Text`
  font-weight: 700;
`;
