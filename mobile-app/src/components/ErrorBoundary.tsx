import React from 'react';
import styled from 'styled-components/native';

type Props = { children: React.ReactNode };

type State = { hasError: boolean; error?: Error };

export default class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false };
  static getDerivedStateFromError(error: Error) { return { hasError: true, error }; }
  handleRetry = () => this.setState({ hasError: false, error: undefined });
  render() {
    if (this.state.hasError) {
      return (
        <Container>
          <Title>Something went wrong</Title>
          <Message>{this.state.error?.message}</Message>
          <Retry onPress={this.handleRetry}><RetryText>Retry</RetryText></Retry>
        </Container>
      );
    }
    return this.props.children as any;
  }
}
const Container = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  padding: ${({theme}) => theme.spacing(3)}px;
  background-color: ${({theme}) => theme.colors.background};
`;
const Title = styled.Text`
  font-size: 20px;
  color: ${({theme}) => theme.colors.text};
  margin-bottom: ${({theme}) => theme.spacing(1)}px;
  font-weight: 700;
`;
const Message = styled.Text`
  font-size: 14px;
  color: ${({theme}) => theme.colors.muted};
  margin-bottom: ${({theme}) => theme.spacing(2)}px;
  text-align: center;
`;
const Retry = styled.TouchableOpacity`
  padding: ${({theme}) => theme.spacing(1.5)}px ${({theme}) => theme.spacing(3)}px;
  background-color: ${({theme}) => theme.colors.primary};
  border-radius: ${({theme}) => theme.radii.sm}px;
`;
const RetryText = styled.Text`
  color: white;
  font-weight: 700;
`;
