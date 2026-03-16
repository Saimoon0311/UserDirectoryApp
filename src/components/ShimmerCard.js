import React from 'react';
import { View, Animated, StyleSheet } from 'react-native';

const ShimmerCard = () => {
  const shimmer = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(shimmer, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(shimmer, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [shimmer]);

  const opacity = shimmer.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7],
  });

  return (
    <Animated.View style={[styles.card, { opacity }]}>
      <View style={styles.avatar} />
      <View style={styles.line1} />
      <View style={styles.line2} />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#f0f0f0',
    padding: 15,
    margin: 10,
    borderRadius: 12,
    flexDirection: 'row',
  },
  avatar: { width: 50, height: 50, backgroundColor: '#ddd', borderRadius: 25 },
  line1: {
    flex: 1,
    height: 15,
    backgroundColor: '#ddd',
    marginLeft: 15,
    borderRadius: 8,
  },
  line2: {
    flex: 1,
    height: 15,
    backgroundColor: '#ddd',
    marginLeft: 15,
    marginTop: 8,
    borderRadius: 8,
  },
});

export default ShimmerCard;
