import React from 'react';
import styled from 'styled-components/native';

export default function EmptyState({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <Container>
      <Title>{title}</Title>
      {!!subtitle && <Subtitle>{subtitle}</Subtitle>}
    </Container>
  );
}
const Container = styled.View`
  padding: ${({theme}) => theme.spacing(4)}px;
  align-items: center;
`;
const Title = styled.Text`
  font-size: 16px;
  font-weight: 600;
  color: ${({theme}) => theme.colors.muted};
  text-align: center;
`;
const Subtitle = styled.Text`
  margin-top: ${({theme}) => theme.spacing(1)}px;
  color: ${({theme}) => theme.colors.muted};
  text-align: center;
`;
