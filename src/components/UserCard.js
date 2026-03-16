import React, { memo } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Linking,
} from 'react-native';
import Icon from 'react-native-vector-icons/AntDesign';
import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite } from '../store/usersSlice';

const UserCard = memo(({ user, onPress, isFavorite }) => {
  const dispatch = useDispatch();
  const darkMode = useSelector(state => state.settings.darkMode);

  const handleToggle = () => dispatch(toggleFavorite(user));

  const theme = {
    card: darkMode ? '#1e1e1e' : '#fff',
    text: darkMode ? '#ffffff' : '#333',
    subText: darkMode ? '#bbb' : '#666',
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.card, { backgroundColor: theme.card }]}
    >
      <Image
        source={{ uri: `https://i.pravatar.cc/150?u=${user.email}` }}
        style={styles.avatar}
      />
      <View style={styles.info}>
        <Text style={[styles.name, { color: theme.text }]}>{user.name}</Text>
        <Text style={[styles.company, { color: theme.subText }]}>
          {user.company.name}
        </Text>
        <TouchableOpacity
          onPress={() => Linking.openURL(`mailto:${user.email}`)}
        >
          <Text style={styles.email}>{user.email}</Text>
        </TouchableOpacity>
        <Text style={[styles.city, { color: theme.subText }]}>
          {user.address.city}
        </Text>
      </View>

      {/* Filled Red Heart when favorite, Empty Gray when not */}
      <TouchableOpacity onPress={handleToggle}>
        <Icon
          name={isFavorite ? 'heart' : 'hearto'}
          size={26}
          color={isFavorite ? '#ff0000' : '#ccc'}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 15,
    margin: 8,
    borderRadius: 12,
    elevation: 3,
  },
  avatar: { width: 60, height: 60, borderRadius: 30 },
  info: { flex: 1, marginLeft: 15 },
  name: { fontWeight: 'bold', fontSize: 18 },
  company: { marginVertical: 4 },
  email: { color: '#007bff', textDecorationLine: 'underline' },
  city: {},
});

export default UserCard;
