// app/(tabs)/index.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAppContext } from '../../context/AppContext';

export default function HomeScreen() {
  const router = useRouter();
  const { setName, setEmail } = useAppContext();

  const [localName, setLocalName] = useState('');
  const [localEmail, setLocalEmail] = useState('');

  const handleSave = () => {
    setName(localName);
    setEmail(localEmail);
    router.push('/items'); // go to second page
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="light-content" />
      <View style={styles.inner}>
        {/* Expo-like logo pill */}
        <View style={styles.logoRow}>
          <View style={styles.logoCircle} />
          <Text style={styles.logoText}>Expo Context Demo</Text>
        </View>

        {/* Card */}
        <View style={styles.box}>
          <Text style={styles.title}>Welcome</Text>
          <Text style={styles.subtitle}>
            Enter your info and we’ll show it on the next screen using React
            Context.
          </Text>

          <Text style={styles.label}>Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Your name"
            placeholderTextColor="#6b7280"
            value={localName}
            onChangeText={setLocalName}
          />

          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="you@example.com"
            placeholderTextColor="#6b7280"
            value={localEmail}
            onChangeText={setLocalEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <TouchableOpacity style={styles.primaryBtn} onPress={handleSave}>
            <Text style={styles.primaryBtnText}>Continue</Text>
          </TouchableOpacity>

          <Text style={styles.helperText}>
            This is just demo data stored in a Context Provider. No account
            needed.
          </Text>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617', // deep slate (like Expo Go)
  },
  inner: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 32,
    justifyContent: 'center',
  },
  logoRow: {
    position: 'absolute',
    top: 40,
    left: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: '#38bdf8', // cyan/blue
    marginRight: 8,
  },
  logoText: {
    color: '#e5e7eb',
    fontSize: 14,
    fontWeight: '600',
  },
  box: {
    width: '100%',
    backgroundColor: '#020617',
    padding: 22,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#1f2937',
    shadowColor: '#000',
    shadowOpacity: 0.5,
    shadowRadius: 30,
    shadowOffset: { width: 0, height: 20 },
    elevation: 10,
  },
  title: {
    color: '#f9fafb',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 6,
  },
  subtitle: {
    color: '#9ca3af',
    fontSize: 13,
    marginBottom: 18,
  },
  label: {
    color: '#9ca3af',
    fontSize: 12,
    marginBottom: 4,
    marginTop: 8,
  },
  input: {
    backgroundColor: '#020617',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#f9fafb',
    borderWidth: 1,
    borderColor: '#374151',
  },
  primaryBtn: {
    marginTop: 18,
    backgroundColor: '#38bdf8', // Expo-like cyan
    paddingVertical: 12,
    borderRadius: 999,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: '#0b1120',
    fontWeight: '700',
    fontSize: 16,
  },
  helperText: {
    marginTop: 12,
    color: '#6b7280',
    fontSize: 11,
    textAlign: 'center',
  },
});
