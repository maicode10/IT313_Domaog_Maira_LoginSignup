import React, { useState } from 'react';
import {
    Text,
    Pressable,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    Keyboard,
    StyleSheet,
} from 'react-native';

function DetailSeparator() {
  return <View style={styles.separator} />;
}

export default function ProfileScreen({ user, onUpdateName, onLogout }) {
  const [editing, setEditing] = useState(false);
  const [nameDraft, setNameDraft] = useState(user.name);
  const [nameError, setNameError] = useState('');

  const details = [
    { id: 'name', label: 'Full Name', value: user.name },
    { id: 'email', label: 'Email', value: user.email },
    { id: 'studentId', label: 'Student ID', value: user.studentId },
  ];

  const initials = user.name
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

     function startEditing() {
    setNameDraft(user.name);
    setNameError('');
    setEditing(true);
  }

  function handleSave() {
    if (!nameDraft.trim()) {
      setNameError('Name cannot be empty.');
      return;
    }
    onUpdateName(user.id, nameDraft.trim());
    setNameError('');
    setEditing(false);
  }

  function handleCancel() {
    setNameDraft(user.name);
    setNameError('');
    setEditing(false);
  }

  function handleLogout() {
    Alert.alert('Log Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log Out', style: 'destructive', onPress: onLogout },
    ]);
  }

   function renderDetail({ item }) {
    const isEditableName = item.id === 'name' && editing;

    return (
      <View style={styles.detailRow}>
        <Text style={styles.detailLabel}>{item.label}</Text>

        {isEditableName ? (
          <View>
            <TextInput
              style={styles.detailInput}
              value={nameDraft}
              onChangeText={setNameDraft}
              autoCapitalize="words"
              autoFocus
            />
            {nameError ? <Text style={styles.errorText}>{nameError}</Text> : null}

            <View style={styles.editActions}>
              <Pressable
                onPress={handleSave}
                style={({ pressed }) => [
                  styles.smallButton,
                  pressed && styles.smallButtonPressed,
                ]}
              >
                <Text style={styles.smallButtonText}>Save</Text>
              </Pressable>

              <Pressable
                onPress={handleCancel}
                style={({ pressed }) => [
                  styles.smallButtonOutline,
                  pressed && styles.smallButtonOutlinePressed,
                ]}
              >
                <Text style={styles.smallButtonOutlineText}>Cancel</Text>
              </Pressable>
            </View>
          </View>
        ) : (
          <Text style={styles.detailValue}>{item.value}</Text>
        )}
      </View>
    );
  }

   return (
    <View style={styles.container}>
      <FlatList
        data={details}
        keyExtractor={(item) => item.id}
        renderItem={renderDetail}
        ItemSeparatorComponent={DetailSeparator}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initials}</Text>
            </View>
            <Text style={styles.name}>{user.name}</Text>
            <Text style={styles.sectionLabel}>Account Details</Text>
          </View>
        }
      />

      <View style={styles.footer}>
        {!editing ? (
          <Pressable
            onPress={startEditing}
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.buttonText}>Edit Profile</Text>
          </Pressable>
        ) : null}

        <Pressable
          onPress={handleLogout}
          style={({ pressed }) => [
            styles.logoutButton,
            pressed && styles.logoutButtonPressed,
          ]}
        >
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EEF0FB',
    paddingTop: 60,
  },
  listContent: {
    paddingHorizontal: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#1A1751',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: 'white',
    fontSize: 32,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1A1751',
    marginTop: 12,
  },
  sectionLabel: {
    alignSelf: 'flex-start',
    fontSize: 13,
    fontWeight: '600',
    color: '#4B5563',
    marginTop: 24,
  },
  detailRow: {
    backgroundColor: 'white',
    padding: 14,
  },
  detailLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 16,
    color: '#111827',
  },
  detailInput: {
    borderWidth: 1,
    borderColor: '#1A1751',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 16,
    color: '#111827',
  },
  errorText: {
    color: '#DC2626',
    fontSize: 12,
    marginTop: 4,
  },
  editActions: {
    flexDirection: 'row',
    marginTop: 10,
  },
  smallButton: {
    backgroundColor: '#1A1751',
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 8,
    marginRight: 10,
  },
  smallButtonPressed: {
    backgroundColor: '#3B3486',
  },
  smallButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  smallButtonOutline: {
    borderWidth: 1,
    borderColor: '#1A1751',
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 8,
  },
  smallButtonOutlinePressed: {
    backgroundColor: '#D7D5EC',
  },
  smallButtonOutlineText: {
    color: '#1A1751',
    fontWeight: 'bold',
  },
  separator: {
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  footer: {
    padding: 24,
  },
  button: {
    backgroundColor: '#1A1751',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonPressed: {
    backgroundColor: '#3B3486',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  logoutButton: {
    borderWidth: 2,
    borderColor: '#DC2626',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  logoutButtonPressed: {
    backgroundColor: '#FEE2E2',
  },
  logoutText: {
    color: '#DC2626',
    fontSize: 16,
    fontWeight: 'bold',
  },
});