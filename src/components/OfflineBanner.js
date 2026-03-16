import React from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';

const OfflineBanner = ({ isOnline }) => {
  const opacity = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(opacity, {
      toValue: isOnline ? 0 : 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, [isOnline]);

  return (
    <Animated.View style={[styles.banner, { opacity }]}>
      <Text style={styles.text}>
        {isOnline
          ? '✅ Back online!'
          : '📴 You are offline – showing cached data'}
      </Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  banner: { padding: 12, alignItems: 'center', backgroundColor: '#dc3545' },
  text: { color: 'white', fontWeight: 'bold', fontSize: 15 },
});

export default OfflineBanner;
