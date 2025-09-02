import React from 'react';
import styled from 'styled-components/native';
import { ActivityIndicator } from 'react-native';

export default function Loading({ text = 'Loading...' }: { text?: string }) {
  return (
    <Container>
      <ActivityIndicator size="large" color="#2E7D32" />
      <Text>{text}</Text>
    </Container>
  );
}
const Container = styled.View`
  padding: ${({theme}) => theme.spacing(2)}px;
  align-items: center;
  justify-content: center;
`;
const Text = styled.Text`
  margin-top: ${({theme}) => theme.spacing(1)}px;
  color: ${({theme}) => theme.colors.muted};
`;
