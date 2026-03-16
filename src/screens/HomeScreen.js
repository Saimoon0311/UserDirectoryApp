import React, { useEffect, useState } from 'react';
import {
  View,
  FlatList,
  RefreshControl,
  TextInput,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers } from '../utils/api';
import UserCard from '../components/UserCard';
import ShimmerCard from '../components/ShimmerCard';
import OfflineBanner from '../components/OfflineBanner';
import { useNetworkStatus } from '../hooks/useNetworkStatus';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Feather';
import { logoutAction } from '../store/authSlice';
import { toggleDarkMode } from '../store/settingsSlice';

const HomeScreen = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { users, loading, error, favorites } = useSelector(
    state => state.users,
  );
  const darkMode = useSelector(state => state.settings.darkMode);
  const { isOnline } = useNetworkStatus();
  // const favorites = useSelector(state => state.users);

  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  // ==================== INITIAL LOAD ====================
  useEffect(() => {
    if (!isOnline) return;
    dispatch({ type: 'FETCH_USERS_START' });
    fetchUsers(1, 10)
      .then(data => {
        dispatch({ type: 'FETCH_USERS_SUCCESS', payload: data });
      })
      .catch(() => {
        dispatch({ type: 'FETCH_USERS_FAIL', payload: 'Failed to load users' });
      });
  }, [isOnline]);

  // ==================== LOAD MORE (Infinite Scroll) ====================
  useEffect(() => {
    if (page === 1 || !isOnline) return;
    fetchUsers(page, 10)
      .then(data => {
        dispatch({ type: 'FETCH_USERS_SUCCESS', payload: [...users, ...data] });
      })
      .catch(() => {});
  }, [page]);

  const onRefresh = () => {
    setRefreshing(true);
    setPage(1);
    fetchUsers(1, 10)
      .then(data => {
        dispatch({ type: 'FETCH_USERS_SUCCESS', payload: data });
      })
      .finally(() => setRefreshing(false));
  };

  const filtered = users.filter(
    u =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()),
  );

  const handleLogout = () => {
    dispatch(logoutAction());
    navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
  };

  const handleDarkToggle = () => dispatch(toggleDarkMode());

  const theme = {
    background: darkMode ? '#121212' : '#f8f9fa',
    text: darkMode ? '#ffffff' : '#333',
    searchBg: darkMode ? '#2a2a2a' : '#fff',
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <OfflineBanner isOnline={isOnline} />

      <View style={styles.header}>
        <TouchableOpacity onPress={handleDarkToggle} style={styles.iconBtn}>
          <Icon name={darkMode ? 'sun' : 'moon'} size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: theme.text }]}>
          User Directory
        </Text>
        <TouchableOpacity onPress={handleLogout} style={styles.iconBtn}>
          <Icon name="log-out" size={24} color="#dc3545" />
        </TouchableOpacity>
      </View>

      <TextInput
        style={[
          styles.search,
          { backgroundColor: theme.searchBg, color: theme.text },
        ]}
        placeholder="Search users..."
        placeholderTextColor={darkMode ? '#888' : '#666'}
        value={search}
        onChangeText={setSearch}
      />

      {loading && page === 1 ? (
        Array(5)
          .fill()
          .map((_, i) => <ShimmerCard key={i} />)
      ) : error ? (
        <View style={{ padding: 20, alignItems: 'center' }}>
          <Text style={{ color: 'red' }}>{error}</Text>
          <Text
            onPress={() => setPage(1)}
            style={{ color: '#007bff', marginTop: 10 }}
          >
            Retry
          </Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => {
            const isFavorite = favorites.some(f => f.id === item.id);
            return (
              <UserCard
                user={item}
                onPress={() => navigation.navigate('Profile', { user: item })}
                isFavorite={isFavorite}
              />
            );
          }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          onEndReached={() => setPage(p => p + 1)}
          onEndReachedThreshold={0.5}
          ListEmptyComponent={
            <Text style={[styles.empty, { color: theme.text }]}>
              No users found
            </Text>
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    paddingTop: -5,
  },
  title: { fontSize: 20, fontWeight: 'bold' },
  iconBtn: { padding: 8 },
  search: {
    margin: 10,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  empty: { textAlign: 'center', marginTop: 50, fontSize: 18 },
});

export default HomeScreen;
