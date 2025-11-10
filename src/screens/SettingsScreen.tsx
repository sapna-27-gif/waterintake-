import React from 'react';
import { View, Text, Button } from 'react-native';
import { signOut } from '../api/auth';

const SettingsScreen = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>Settings</Text>
    <Button title="Sign Out" onPress={signOut} />
  </View>
);

export default SettingsScreen;
