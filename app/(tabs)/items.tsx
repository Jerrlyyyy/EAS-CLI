// app/(tabs)/items.tsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAppContext } from '../../context/AppContext';

export default function ItemsScreen() {
  const router = useRouter();
  const { name, email } = useAppContext(); // read from context

  const handleBack = () => {
    router.back(); // go back to first page
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="light-content" />
      <View style={styles.inner}>
        {/* Header / breadcrumb */}
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.headerTitle}>Context Preview</Text>
            <Text style={styles.headerSubtitle}>
              This screen is reading data from your Context Provider.
            </Text>
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.scroll}>
          <View style={styles.card}>
            <Text style={styles.title}>Your Info</Text>

            <View style={styles.row}>
              <Text style={styles.label}>Name</Text>
              <Text style={styles.value}>{name || 'No name set'}</Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>Email</Text>
              <Text style={styles.value}>{email || 'No email set'}</Text>
            </View>

            <View style={styles.infoBox}>
              <Text style={styles.infoText}>
                These values come from a React Context that you updated on the
                previous screen. No props were passed between screens.
              </Text>
            </View>

            <TouchableOpacity style={styles.primaryBtn} onPress={handleBack}>
              <Text style={styles.primaryBtnText}>Back to Form</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617', // same deep slate as index
  },
  inner: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 24,
  },
  headerRow: {
    marginBottom: 16,
  },
  headerTitle: {
    color: '#e5e7eb',
    fontSize: 18,
    fontWeight: '700',
  },
  headerSubtitle: {
    color: '#6b7280',
    fontSize: 12,
    marginTop: 4,
  },
  scroll: {
    paddingBottom: 24,
  },
  card: {
    backgroundColor: '#020617',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#1f2937',
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.5,
    shadowRadius: 28,
    shadowOffset: { width: 0, height: 18 },
    elevation: 10,
  },
  title: {
    color: '#f9fafb',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'left',
  },
  row: {
    marginBottom: 12,
  },
  label: {
    color: '#9ca3af',
    fontSize: 12,
    marginBottom: 2,
  },
  value: {
    color: '#e5e7eb',
    fontSize: 16,
    fontWeight: '600',
  },
  infoBox: {
    marginTop: 12,
    marginBottom: 16,
    padding: 10,
    borderRadius: 12,
    backgroundColor: '#0b1120',
    borderWidth: 1,
    borderColor: '#1e293b',
  },
  infoText: {
    color: '#9ca3af',
    fontSize: 12,
  },
  primaryBtn: {
    marginTop: 8,
    backgroundColor: '#38bdf8', // cyan like index
    borderRadius: 999,
    paddingVertical: 11,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: '#0b1120',
    fontWeight: '700',
    fontSize: 15,
  },
});
