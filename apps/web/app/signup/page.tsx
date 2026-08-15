import { redirect } from 'next/navigation';

// Sign-in/sign-up step removed — the app opens directly.
export default function SignupRedirect() {
  redirect('/app/dashboard');
}
