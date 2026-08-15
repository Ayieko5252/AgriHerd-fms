import { redirect } from 'next/navigation';

// Sign-in step removed — the app opens directly. Any old /login link lands in the app.
export default function LoginRedirect() {
  redirect('/app/dashboard');
}
