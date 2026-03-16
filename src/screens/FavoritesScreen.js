import React from 'react';
import { View, FlatList, Text, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import UserCard from '../components/UserCard';
import { useNavigation } from '@react-navigation/native';

const FavoritesScreen = () => {
  // === ALL HOOKS AT THE TOP - NO CONDITIONS BEFORE THEM ===
  const navigation = useNavigation();
  const state = useSelector(reduxState => ({
    users: reduxState.users.users || [],
    favorites: reduxState.users.favorites || [],
    darkMode: reduxState.settings.darkMode || false,
  }));

  const favUsers = state.users.filter(u =>
    state.favorites.some(f => f.id === u.id),
  );

  const theme = {
    background: state.darkMode ? '#121212' : '#f8f9fa',
    text: state.darkMode ? '#ffffff' : '#888',
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <FlatList
        data={favUsers}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <UserCard
            user={item}
            onPress={() => navigation.navigate('Profile', { user: item })}
            isFavorite={true}
          />
        )}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: theme.text }]}>
            No favorites yet. Add some from Home!
          </Text>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  empty: { textAlign: 'center', marginTop: 100, fontSize: 18 },
});

export default FavoritesScreen;
