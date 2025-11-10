import React, { useState } from 'react';
import { View, Text, Button, TextInput } from 'react-native';
import { signInWithGoogle, signInWithPhone, confirmCode } from '../api/auth';

export const LoginScreen = () => {
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [confirmation, setConfirmation] = useState<any>(null);

  const handlePhoneSignIn = async () => {
    const conf = await signInWithPhone(phone);
    setConfirmation(conf);
  };

  const handleConfirmCode = async () => {
    await confirmCode(confirmation, code);
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Login to Water Tracker</Text>
      <Button title="Sign in with Google" onPress={signInWithGoogle} />

      <TextInput
        placeholder="+1 123 456 7890"
        value={phone}
        onChangeText={setPhone}
        style={{ borderWidth: 1, width: 200, marginTop: 10 }}
      />
      <Button title="Send Code" onPress={handlePhoneSignIn} />

      {confirmation && (
        <>
          <TextInput
            placeholder="Enter code"
            value={code}
            onChangeText={setCode}
            style={{ borderWidth: 1, width: 200, marginTop: 10 }}
          />
          <Button title="Confirm Code" onPress={handleConfirmCode} />
        </>
      )}
    </View>
  );
};
