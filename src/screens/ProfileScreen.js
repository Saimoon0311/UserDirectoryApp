import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { useDispatch, useSelector } from 'react-redux';
import { useRoute, useNavigation } from '@react-navigation/native';
import { toggleFavorite, updateNote } from '../store/usersSlice';

const ProfileScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const darkMode = useSelector(state => state.settings.darkMode);
  const user = route.params.user;
  const favorites = useSelector(state => state.users.favorites);
  const isFav = favorites.some(f => f.id === user.id);
  const currentNote = favorites.find(f => f.id === user.id)?.note || '';

  const [noteText, setNoteText] = useState(currentNote);

  const theme = {
    background: darkMode ? '#121212' : '#fff',
    text: darkMode ? '#ffffff' : '#333',
    label: darkMode ? '#bbb' : '#555',
  };

  const handleToggle = () => dispatch(toggleFavorite(user));
  const handleSaveNote = () => {
    if (isFav) dispatch(updateNote({ id: user.id, note: noteText }));
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <Image
        source={{ uri: `https://i.pravatar.cc/150?u=${user.email}` }}
        style={styles.avatar}
      />
      <Text style={[styles.name, { color: theme.text }]}>{user.name}</Text>
      <Text style={[styles.company, { color: theme.text }]}>
        {user.company.name}
      </Text>

      <View style={styles.detailRow}>
        <Text style={[styles.label, { color: theme.label }]}>Email</Text>
        <Text style={[styles.value, { color: theme.text }]}>{user.email}</Text>
      </View>
      <View style={styles.detailRow}>
        <Text style={[styles.label, { color: theme.label }]}>Phone</Text>
        <Text style={[styles.value, { color: theme.text }]}>{user.phone}</Text>
      </View>
      <View style={styles.detailRow}>
        <Text style={[styles.label, { color: theme.label }]}>City</Text>
        <Text style={[styles.value, { color: theme.text }]}>
          {user.address.city}
        </Text>
      </View>
      <View style={styles.detailRow}>
        <Text style={[styles.label, { color: theme.label }]}>Website</Text>
        <Text style={[styles.value, { color: theme.text }]}>
          {user.website}
        </Text>
      </View>

      <TouchableOpacity onPress={handleToggle} style={styles.heartButton}>
        <Icon
          name={isFav ? 'heart' : 'heart'}
          size={40}
          color={isFav ? 'red' : 'gray'}
        />
      </TouchableOpacity>

      {isFav && (
        <TextInput
          style={[
            styles.noteInput,
            {
              backgroundColor: darkMode ? '#2a2a2a' : '#fff',
              color: theme.text,
              borderColor: darkMode ? '#555' : '#ddd',
            },
          ]}
          placeholder="Add note about this user..."
          placeholderTextColor={darkMode ? '#888' : '#666'}
          value={noteText}
          onChangeText={setNoteText}
          onBlur={handleSaveNote}
          multiline
        />
      )}

      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
        <Text style={{ color: 'white', fontWeight: 'bold' }}>Back to Home</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignSelf: 'center',
    marginVertical: 20,
  },
  name: { fontSize: 26, fontWeight: 'bold', textAlign: 'center' },
  company: { fontSize: 18, textAlign: 'center', marginBottom: 20 },
  detailRow: { marginVertical: 10 },
  label: { fontWeight: 'bold' },
  value: { fontSize: 16 },
  heartButton: { alignSelf: 'center', marginVertical: 20 },
  noteInput: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 15,
    height: 100,
    marginTop: 20,
  },
  back: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 30,
  },
});

export default ProfileScreen;
