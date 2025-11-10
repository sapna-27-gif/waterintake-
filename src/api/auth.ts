import { GoogleSignin } from '@react-native-google-signin/google-signin';
import auth from '@react-native-firebase/auth';

GoogleSignin.configure({
  webClientId: 'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com',
});

export async function signInWithGoogle() {
  // Sign in and get the tokens
  await GoogleSignin.hasPlayServices();
  await GoogleSignin.signIn();

  const { idToken } = await GoogleSignin.getTokens(); // ✅ get the idToken properly

  const googleCredential = auth.GoogleAuthProvider.credential(idToken);
  return auth().signInWithCredential(googleCredential);
}

export async function signInWithPhone(phoneNumber: string) {
  const confirmation = await auth().signInWithPhoneNumber(phoneNumber);
  return confirmation; // you'll confirm with code later
}

export async function confirmCode(confirmation: any, code: string) {
  return confirmation.confirm(code);
}

export async function signOut() {
  await auth().signOut();
}
