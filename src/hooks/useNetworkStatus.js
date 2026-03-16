import { useState, useEffect } from 'react';
import NetInfo from '@react-native-community/netinfo';

export const useNetworkStatus = () => {
  const [status, setStatus] = useState({ isOnline: true, isSlow: false });

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      const isSlow =
        state.type === 'cellular' &&
        (state.details?.effectiveType === '2g' || state.details?.strength < 40);
      setStatus({
        isOnline: state.isConnected && state.isInternetReachable !== false,
        isSlow,
      });
    });
    return unsubscribe;
  }, []);

  return status;
};
