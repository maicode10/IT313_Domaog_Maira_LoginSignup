# IT313 Campus Connect - Login, Sign-Up, and Profile

## The Problem
Campus Connect is a student app for IT313. Before any other feature can be added,
a student must be able to create an account, log in, and view their profile.
This Expo (React Native) app builds only the user interface and the input
handling. Authentication is simulated in memory: there is no server, no database,
and no real security.

## Component Structure
- **App.js** - the parent. Holds the `users` array, the `currentUser`, and the
  current `screen` ("login", "signup", or "profile") in state, and switches
  screens with conditional rendering. Arrays are never mutated with `push`.
- **FormField** - reusable input. Receives `label`, `value`, `onChangeText`, an
  optional `error`, and any extra TextInput props (`secureTextEntry`,
  `keyboardType`, `autoCapitalize`). Renders the label, the input, and the error
  text, or `null` when there is no error. Wrapped in `forwardRef` so a parent can
  focus the input inside it.
- **LoginScreen** - controlled email and password fields, a Show/Hide toggle, and
  a return key that moves from email to password and then submits.
- **SignupScreen** - five controlled fields held in one state object and updated
  by a single `updateField` function.
- **ProfileScreen** - avatar with the user's initials, the name, and the account
  details in a FlatList. The Full Name row switches into a controlled TextInput
  with Save and Cancel. Log Out asks for confirmation with `Alert.alert`.

## Validation Rules
**Login**
- Email and password are both required.
- The email must contain "@".
- If no user in the array matches the email and password, the screen shows
  "Invalid email or password."

**Sign Up**
- Full name is required.
- The email must contain "@" and must not already be registered.
- The student ID must contain only digits and must be 7 to 10 digits long.
- The password must be at least 8 characters.
- The confirm password must match the password.

**Profile**
- The edited full name cannot be empty.

## Keyboard Handling
Login and Sign Up are wrapped in a `KeyboardAvoidingView` (behavior chosen with
`Platform.OS`) around a `ScrollView` with `keyboardShouldPersistTaps="handled"`,
so the buttons stay reachable and work on the first tap while the keyboard is
open. `Keyboard.dismiss()` is called on submit.

## How to Run
1. Install dependencies: `npm install`
2. Start the app: `npx expo start`
3. Scan the QR code with Expo Go, or press `a` to open an Android emulator.

## Test Account
The seed account is `ana.reyes@ustp.edu.ph` with the password `Password123`.
It is made-up data for this classroom activity only.
