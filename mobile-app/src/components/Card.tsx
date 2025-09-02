import React from 'react';
import styled from 'styled-components/native';

type Props = {
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  onPress?: () => void;
};

export default function Card({ title, children, footer, onPress }: Props) {
  const Cmp: any = onPress ? Touchable : Container;
  return (
    <Cmp onPress={onPress}>
      {!!title && <Title>{title}</Title>}
      <Content>{children}</Content>
      {!!footer && <Footer>{footer}</Footer>}
    </Cmp>
  );
}
const Container = styled.View`
  background-color: ${({theme}) => theme.colors.surface};
  border-radius: ${({theme}) => theme.radii.md}px;
  padding: ${({theme}) => theme.spacing(2)}px;
  margin-bottom: ${({theme}) => theme.spacing(2)}px;
  shadow-color: #000000;
  shadow-opacity: 0.08;
  shadow-radius: 8px;
  elevation: 2;
`;
const Touchable = styled.TouchableOpacity`
  background-color: ${({theme}) => theme.colors.surface};
  border-radius: ${({theme}) => theme.radii.md}px;
  padding: ${({theme}) => theme.spacing(2)}px;
  margin-bottom: ${({theme}) => theme.spacing(2)}px;
  shadow-color: #000000;
  shadow-opacity: 0.08;
  shadow-radius: 8px;
  elevation: 2;
`;
const Title = styled.Text`
  font-size: 16px;
  font-weight: 700;
  color: ${({theme}) => theme.colors.text};
  margin-bottom: ${({theme}) => theme.spacing(1)}px;
`;
const Content = styled.View``;
const Footer = styled.View`
  margin-top: ${({theme}) => theme.spacing(1)}px;
`;
