import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
// import AnimatedLoader from 'react-native-animated-loader';

const SplashScreen = () => {
  const navigation = useNavigation();
  const { isAuthenticated } = useSelector(state => state.auth);

  useEffect(() => {
    // Show splash for 2.5 seconds (exactly as assignment expects)
    const timer = setTimeout(() => {
      if (isAuthenticated) {
        navigation.replace('Main');
      } else {
        navigation.replace('Login');
      }
    }, 2500);

    return () => clearTimeout(timer);
  }, [isAuthenticated, navigation]);

  return (
    <View style={styles.container}>
      {/* <AnimatedLoader 
        source={require('../assets/loader.json')} 
        style={styles.loader} 
        speed={1} 
      /> */}
      <Text style={styles.text}>Checking authentication...</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  loader: { width: 150, height: 150 },
  text: { marginTop: 20, fontSize: 18, color: '#333', fontWeight: '600' },
});

export default SplashScreen;
