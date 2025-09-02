import React from 'react';
import styled from 'styled-components/native';
import Card from '../../components/Card';
import { useQuery } from '@tanstack/react-query';
import { Soil } from '../../api/mock';

export default function SoilListScreen() {
  const profiles = useQuery({ queryKey: ['soil', 'profiles'], queryFn: Soil.listSoilProfiles });

  return (
    <Container contentContainerStyle={{ padding: 16 }}>
      <Card title="Your Fields">
        {profiles.data && profiles.data.length ? (
          profiles.data.map(p => (
            <Field key={p.id}>
              <FieldName>{p.name}</FieldName>
              <FieldMeta>{p.soilType ?? 'Unknown type'}</FieldMeta>
            </Field>
          ))
        ) : (
          <P>No fields added yet.</P>
        )}
      </Card>
    </Container>
  );
}
const Container = styled.ScrollView`
  flex: 1;
  background-color: ${({theme}) => theme.colors.background};
`;
const Field = styled.View`
  padding-vertical: 8px;
  border-bottom-width: 1px;
  border-bottom-color: ${({theme}) => theme.colors.border};
`;
const FieldName = styled.Text`
  font-weight: 700;
  color: ${({theme}) => theme.colors.text};
`;
const FieldMeta = styled.Text`
  color: ${({theme}) => theme.colors.muted};
`;
const P = styled.Text`
  color: ${({theme}) => theme.colors.text};
`;
