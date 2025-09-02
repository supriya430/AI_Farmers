import React, { useState } from 'react';
import styled from 'styled-components/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const slides = [
  { title: 'Crop Advisory', subtitle: 'Stage-based guidance, irrigation and fertilizer tips.' },
  { title: 'Weather Dashboard', subtitle: '7-day forecast and ag metrics at a glance.' },
  { title: 'Soil Tracking', subtitle: 'Track pH, NPK, moisture and get recommendations.' }
];

export default function Onboarding({ navigation }: any) {
  const [index, setIndex] = useState(0);
  const onNext = async () => {
    if (index < slides.length - 1) setIndex(i => i + 1);
    else {
      await AsyncStorage.setItem('aifarmers:onboarded', '1');
      navigation.replace('Main');
    }
  };
  return (
    <Container>
      <Title>{slides[index].title}</Title>
      <Subtitle>{slides[index].subtitle}</Subtitle>
      <Dots>
        {slides.map((_, i) => (
          <Dot key={i} active={i === index} />
        ))}
      </Dots>
      <NextButton onPress={onNext}><NextLabel>{index === slides.length - 1 ? 'Get started' : 'Next'}</NextLabel></NextButton>
    </Container>
  );
}

const Container = styled.View`
  flex: 1;
  padding: ${({theme}) => theme.spacing(4)}px;
  justify-content: center;
  background-color: ${({theme}) => theme.colors.background};
`;
const Title = styled.Text`
  font-size: 28px;
  font-weight: 800;
  color: ${({theme}) => theme.colors.text};
`;
const Subtitle = styled.Text`
  margin-top: ${({theme}) => theme.spacing(1)}px;
  color: ${({theme}) => theme.colors.muted};
`;
const Dots = styled.View`
  flex-direction: row;
  margin-top: ${({theme}) => theme.spacing(3)}px;
`;
const Dot = styled.View<{active: boolean}>`
  width: 10px;
  height: 10px;
  border-radius: 5px;
  background-color: ${({active, theme}) => active ? theme.colors.primary : theme.colors.border};
  margin-right: ${({theme}) => theme.spacing(1)}px;
`;
const NextButton = styled.TouchableOpacity`
  position: absolute;
  bottom: ${({theme}) => theme.spacing(4)}px;
  left: ${({theme}) => theme.spacing(4)}px;
  right: ${({theme}) => theme.spacing(4)}px;
  background-color: ${({theme}) => theme.colors.primary};
  padding: ${({theme}) => theme.spacing(2)}px;
  border-radius: ${({theme}) => theme.radii.lg}px;
  align-items: center;
`;
const NextLabel = styled.Text`
  color: white;
  font-weight: 700;
  font-size: 16px;
`;
