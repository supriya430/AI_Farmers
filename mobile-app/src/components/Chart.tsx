import React from 'react';
import { Svg, Polyline } from 'react-native-svg';
import styled from 'styled-components/native';

type Props = {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
};

export default function Chart({ data, width = 280, height = 100, color = '#2E7D32' }: Props) {
  if (!data.length) return null;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const padding = 8;
  const xStep = (width - padding * 2) / (data.length - 1 || 1);
  const yScale = max === min ? 1 : (height - padding * 2) / (max - min);
  const points = data
    .map((v, i) => {
      const x = padding + i * xStep;
      const y = height - padding - (v - min) * yScale;
      return `${x},${y}`;
    })
    .join(' ');
  return (
    <Wrapper>
      <Svg width={width} height={height}>
        <Polyline points={points} fill="none" stroke={color} strokeWidth="2" />
      </Svg>
    </Wrapper>
  );
}
const Wrapper = styled.View`
  align-items: center;
  justify-content: center;
`;
