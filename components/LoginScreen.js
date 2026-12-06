import React, {useRef, useState} from 'react';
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

export default function LoginScreen ({users, onLogin, onGoToSignup}){
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword ] = useState(false);
    const [error, setError] = useState({});
    const passwordRef = useRef(null);

}

function handleLogin(){
    Keyboard.dismiss();

     const nextErrors = {};
    if (!email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!email.includes('@')) {
      nextErrors.email = 'Email must contain "@".';
    }
    if (!password) {
      nextErrors.password = 'Password is required.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const match = users.find(
      (user) =>
        user.email.toLowerCase() === email.trim().toLowerCase() &&
        user.password === password
    );

    if (!match) {
      setErrors({ form: 'Invalid email or password.' });
      return;
    }

    setErrors({});
    onLogin(match);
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
        <Text style={styles.title}>Campus Connect</Text>
        <Text style={styles.subtitle}>Log in to your student account</Text>

        <FormField
          label="Email"
          value={email}
          onChangeText={setEmail}
          error={errors.email}
          placeholder="you@ustp.edu.ph"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="next"
          onSubmitEditing={() => passwordRef.current?.focus()}
        />

        <FormField
          ref={passwordRef}
          label="Password"
          value={password}
          onChangeText={setPassword}
          error={errors.password}
          placeholder="Your password"
          secureTextEntry={!showPassword}
          autoCapitalize="none"
          returnKeyType="go"
          onSubmitEditing={handleLogin}
        />

        <Pressable
          onPress={() => setShowPassword(!showPassword)}
          style={styles.toggle}
        >
          <Text style={styles.toggleText}>
            {showPassword ? 'Hide password' : 'Show password'}
          </Text>
        </Pressable>

        {} {errors.form ? <Text style={styles.formError}>{errors.form}</Text> : null}

        <Pressable
          onPress={handleLogin}
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonText}>Log In</Text>
        </Pressable>

        <Pressable onPress={onGoToSignup} style={styles.link}>
          <Text style={styles.linkText}>
            Don't have an account? Create one
          </Text>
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
    justifyContent: 'center',
    padding: 24,
    paddingTop: 60,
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
  toggle: {
    alignSelf: 'flex-start',
    paddingVertical: 4,
    marginBottom: 10,
  },
  toggleText: {
    color: '#1A1751',
    fontWeight: '600',
    fontSize: 13,
  },
  formError: {
    color: '#DC2626',
    fontSize: 14,
    marginBottom: 10,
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
  link: {
    marginTop: 16,
    alignItems: 'center',
  },
  linkText: {
    color: '#1A1751',
    fontSize: 14,
  },
});