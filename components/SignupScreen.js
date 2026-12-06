import React, {useState } from 'react';
import {
    Text,
    Pressable,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    Keyboard,
    StyleSheet,
} from 'react-native';
import FormField from './FormField';    

export default function SignupScreen({ users, onSignup, onGoToLogin }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    studentId: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});

  function updateField(field, value) {
    setForm((previous) => ({ ...previous, [field]: value }));
  }

  function validate() {
    const nextErrors = {};
  if (!form.name.trim()) {
      nextErrors.name = 'Full name is required.';
    }

    if (!form.email.includes('@')) {
      nextErrors.email = 'Email must contain "@".';
    } else if (
      users.some(
        (user) => user.email.toLowerCase() === form.email.trim().toLowerCase()
      )
    ) {
      nextErrors.email = 'This email is already registered.';
    }

    if (!form.studentId.trim()) {
      nextErrors.studentId = 'Student ID is required.';
    } else if (!/^[0-9]+$/.test(form.studentId)) {
      nextErrors.studentId = 'Student ID must contain digits only.';
    } else if (form.studentId.length < 7 || form.studentId.length > 10) {
      nextErrors.studentId = 'Student ID must be 7 to 10 digits long.';
    }

    if (form.password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.';
    }

    if (form.confirmPassword !== form.password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    return nextErrors;
  }

  function handleSignup() {
      Keyboard.dismiss();

    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const newUser = {
      id: 'u' + Date.now(),
      name: form.name.trim(),
      email: form.email.trim(),
      studentId: form.studentId,
      password: form.password,
    };

    onSignup(newUser);
  }  Keyboard.dismiss();

    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const newUser = {
      id: 'u' + Date.now(),
      name: form.name.trim(),
      email: form.email.trim(),
      studentId: form.studentId,
      password: form.password,
    };

    onSignup(newUser);
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Join IT313 Campus Connect</Text>

        <FormField
          label="Full Name"
          value={form.name}
          onChangeText={(text) => updateField('name', text)}
          error={errors.name}
          placeholder="Juan Dela Cruz"
          autoCapitalize="words"
        />

        <FormField
          label="Email"
          value={form.email}
          onChangeText={(text) => updateField('email', text)}
          error={errors.email}
          placeholder="you@ustp.edu.ph"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />

        <FormField
          label="Student ID"
          value={form.studentId}
          onChangeText={(text) => updateField('studentId', text)}
          error={errors.studentId}
          placeholder="2023001234"
          keyboardType="numeric"
          maxLength={10}
        />

        <FormField
          label="Password"
          value={form.password}
          onChangeText={(text) => updateField('password', text)}
          error={errors.password}
          placeholder="At least 8 characters"
          secureTextEntry
          autoCapitalize="none"
        />

        <FormField
          label="Confirm Password"
          value={form.confirmPassword}
          onChangeText={(text) => updateField('confirmPassword', text)}
          error={errors.confirmPassword}
          placeholder="Re-type your password"
          secureTextEntry
          autoCapitalize="none"
        />

         <Pressable
          onPress={handleSignup}
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonText}>Sign Up</Text>
        </Pressable>

        <Pressable onPress={onGoToLogin} style={styles.link}>
          <Text style={styles.linkText}>Already have an account? Log in</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: '#EEF0FB',
  },
  container: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1A1751',
  },
  subtitle: {
    fontSize: 14,
    color: '#4B5563',
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#1A1751',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 6,
  },
  buttonPressed: {
    backgroundColor: '#3B3486',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  link: {
    marginTop: 16,
    alignItems: 'center',
  },
  linkText: {
    color: '#1A1751',
    fontSize: 14,
  },
});