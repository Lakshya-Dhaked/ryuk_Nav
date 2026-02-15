import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { HomeScreen } from './src/screens/HomeScreen';
import { ARNavigationScreen } from './src/screens/ARNavigationScreen';

export default function App() {
  const [mode, setMode] = useState<'HOME' | 'AR'>('HOME');
  const [route, setRoute] = useState<{ start: string; end: string } | null>(null);

  const startNavigation = (startId: string, endId: string) => {
    setRoute({ start: startId, end: endId });
    setMode('AR');
  };

  const exitNavigation = () => {
    setMode('HOME');
    setRoute(null);
  };

  return (
    <View style={styles.container}>
      {mode === 'HOME' ? (
        <HomeScreen onStartNavigation={startNavigation} />
      ) : (
        <ARNavigationScreen
          startId={route!.start}
          endId={route!.end}
          onExit={exitNavigation}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
