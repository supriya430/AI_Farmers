import React from 'react';
import styled from 'styled-components/native';
import { Controller, Control } from 'react-hook-form';
import { TextInputProps } from 'react-native';

type Props = TextInputProps & {
  name: string;
  control: Control<any>;
  label?: string;
  rules?: any;
};

export default function FormInput({ name, control, label, rules, ...rest }: Props) {
  return (
    <Container>
      {!!label && <Label>{label}</Label>}
      <Controller
        control={control}
        rules={rules}
        name={name}
        render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
          <>
            <Input value={value} onChangeText={onChange} onBlur={onBlur} {...rest} />
            {!!error && <Error>{error.message}</Error>}
          </>
        )}
      />
    </Container>
  );
}
const Container = styled.View`
  margin-bottom: ${({theme}) => theme.spacing(2)}px;
`;
const Label = styled.Text`
  margin-bottom: ${({theme}) => theme.spacing(1)}px;
  color: ${({theme}) => theme.colors.muted};
`;
const Input = styled.TextInput`
  border: 1px solid ${({theme}) => theme.colors.border};
  border-radius: ${({theme}) => theme.radii.sm}px;
  padding: ${({theme}) => theme.spacing(1.5)}px ${({theme}) => theme.spacing(1.5)}px;
  color: ${({theme}) => theme.colors.text};
  background-color: ${({theme}) => theme.colors.surface};
`;
const Error = styled.Text`
  color: ${({theme}) => theme.colors.danger};
  margin-top: ${({theme}) => theme.spacing(0.5)}px;
`;
