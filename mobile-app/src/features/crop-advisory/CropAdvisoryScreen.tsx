import React from 'react';
import styled from 'styled-components/native';
import Card from '../../components/Card';
import { useQuery } from '@tanstack/react-query';
import { Crops } from '../../api/mock';

export default function CropAdvisoryScreen() {
  const crops = useQuery({ queryKey: ['crops'], queryFn: Crops.getCrops });
  const advisory = useQuery({ queryKey: ['advisory', 'wheat'], queryFn: () => Crops.getCropAdvisory('wheat') });

  return (
    <Container contentContainerStyle={{ padding: 16 }}>
      <Card title="Select Crop">
        <Row>
          {crops.data?.map(c => <Chip key={c.id}>{c.name}</Chip>)}
        </Row>
      </Card>
      {advisory.data && (
        <Card title="Advisory (Wheat)">
          <P>Stage: {advisory.data.stage}</P>
          <P>Irrigation: {advisory.data.irrigation}</P>
          <P>Fertilizer: {advisory.data.fertilizer}</P>
          <P>Pests: {advisory.data.pests.join(', ')}</P>
          <P>Tips: {advisory.data.tips.join(' • ')}</P>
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
`;
const Chip = styled.Text`
  padding: 8px 12px;
  background-color: ${({theme}) => theme.colors.secondary};
  color: white;
  border-radius: 16px;
  margin-right: 8px;
  margin-bottom: 8px;
`;
const P = styled.Text`
  color: ${({theme}) => theme.colors.text};
  margin-bottom: 4px;
`;
