import React from 'react';
import { RefreshControl, ScrollView, ScrollViewProps } from 'react-native';

type Props = ScrollViewProps & {
  refreshing: boolean;
  onRefresh: () => void;
};

export default function PullToRefresh({ refreshing, onRefresh, children, ...rest }: Props) {
  return (
    <ScrollView {...rest} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
      {children}
    </ScrollView>
  );
}
