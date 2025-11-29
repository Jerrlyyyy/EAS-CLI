// app/(tabs)/items.tsx
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';

import { auth, db } from '../../firebaseConfig';
import {
  onAuthStateChanged,
  signOut,
  User as FirebaseUser,
} from 'firebase/auth';
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  where,
  serverTimestamp,
} from 'firebase/firestore';

type Item = {
  id: string;
  itemName: string;
  description: string;
  tags: string[];
  createdBy: string;
};

export default function ItemsScreen() {
  const router = useRouter();

  const [user, setUser] = useState<FirebaseUser | null>(null);

  // form state
  const [itemName, setItemName] = useState('');
  const [description, setDescription] = useState('');
  const [tagsText, setTagsText] = useState('');

  // items from Firestore
  const [items, setItems] = useState<Item[]>([]);

  // 🔹 Listen to auth state
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      if (!u) {
        // not logged in → go back to login/register page
        router.replace('/');
      } else {
        setUser(u);
      }
    });
    return unsub;
  }, []);

  // 🔹 Listen to items created by this user
  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'items'),
      where('createdBy', '==', user.uid)
    );

    const unsub = onSnapshot(q, (snap) => {
      const data: Item[] = snap.docs.map((docSnap) => {
        const d = docSnap.data() as Omit<Item, 'id'>;
        return { id: docSnap.id, ...d };
      });
      setItems(data);
    });

    return unsub;
  }, [user]);

  // 3.) Logout – sign out + back to login/register
  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.replace('/'); // 👈 back to index.tsx (login/register)
    } catch (err: any) {
      Alert.alert('Logout error', err.message ?? 'Something went wrong.');
    }
  };

  // 4 & 5.) Create an item + append createdBy
  const handleCreateItem = async () => {
    if (!user) {
      Alert.alert('Not logged in', 'Please log in again.');
      return;
    }

    if (!itemName.trim()) {
      Alert.alert('Validation', 'Item Name is required.');
      return;
    }

    try {
      const tags = tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

      await addDoc(collection(db, 'items'), {
        itemName: itemName.trim(),
        description: description.trim(),
        tags,
        createdBy: user.uid, // ✅ user UUID here
        createdAt: serverTimestamp(),
      });

      setItemName('');
      setDescription('');
      setTagsText('');
    } catch (err: any) {
      Alert.alert('Create item error', err.message ?? 'Something went wrong.');
    }
  };

  // 6.) Display items
  const renderItem = ({ item }: { item: Item }) => (
    <View style={styles.itemRow}>
      <Text style={styles.itemName}>{item.itemName}</Text>
      {item.description ? (
        <Text style={styles.itemDescription}>{item.description}</Text>
      ) : null}
      {item.tags.length > 0 && (
        <Text style={styles.itemTags}>Tags: {item.tags.join(', ')}</Text>
      )}
      <Text style={styles.itemCreatedBy}>createdBy: {item.createdBy}</Text>
    </View>
  );

  if (!user) {
    // short loading UI while checking auth
    return (
      <View style={[styles.container, { justifyContent: 'center' }]}>
        <Text style={{ textAlign: 'center', color: '#1f2933' }}>
          Checking session...
        </Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* HEADER + LOGOUT */}
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.helloText}>Hello 👋</Text>
            <Text style={styles.emailText}>{user.email}</Text>
          </View>

          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>

        {/* CREATE ITEM */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Create Item</Text>

          <Text style={styles.label}>Item Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter item name"
            placeholderTextColor="#9ca3af"
            value={itemName}
            onChangeText={setItemName}
          />

          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[styles.input, styles.multiline]}
            placeholder="Enter description"
            placeholderTextColor="#9ca3af"
            value={description}
            onChangeText={setDescription}
            multiline
          />

          <Text style={styles.label}>Tags (array)</Text>
          <TextInput
            style={styles.input}
            placeholder="tag1, tag2, tag3"
            placeholderTextColor="#9ca3af"
            value={tagsText}
            onChangeText={setTagsText}
          />

          <TouchableOpacity style={styles.primaryBtn} onPress={handleCreateItem}>
            <Text style={styles.primaryBtnText}>Save Item</Text>
          </TouchableOpacity>
        </View>

        {/* DISPLAY ITEMS */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>My Items</Text>
          {items.length === 0 ? (
            <Text style={styles.emptyText}>No items yet. Create one above.</Text>
          ) : (
            <FlatList
              data={items}
              keyExtractor={(item) => item.id}
              renderItem={renderItem}
              scrollEnabled={false}
            />
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// ---------- STYLES (white + blue theme) ----------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e5f1ff', // light blue bg
    paddingHorizontal: 16,
    paddingTop: 40,
  },
  scroll: {
    paddingBottom: 40,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  helloText: {
    color: '#1d4ed8',
    fontSize: 20,
    fontWeight: '700',
  },
  emailText: {
    color: '#4b5563',
    marginTop: 2,
  },
  logoutBtn: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#2563eb',
    paddingHorizontal: 14,
    paddingVertical: 6,
    backgroundColor: '#eff6ff',
  },
  logoutText: {
    color: '#1d4ed8',
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#bfdbfe',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  sectionTitle: {
    color: '#1f2933',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  label: {
    color: '#4b5563',
    marginBottom: 4,
    fontSize: 13,
  },
  input: {
    backgroundColor: '#f9fafb',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#111827',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#bfdbfe',
  },
  multiline: {
    minHeight: 70,
    textAlignVertical: 'top',
  },
  primaryBtn: {
    backgroundColor: '#2563eb',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  primaryBtnText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 16,
  },
  emptyText: {
    color: '#6b7280',
  },
  itemRow: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  itemName: {
    color: '#111827',
    fontWeight: '600',
    fontSize: 16,
  },
  itemDescription: {
    color: '#4b5563',
    marginTop: 2,
  },
  itemTags: {
    color: '#2563eb',
    marginTop: 2,
    fontSize: 12,
  },
  itemCreatedBy: {
    color: '#9ca3af',
    marginTop: 2,
    fontSize: 11,
  },
});
