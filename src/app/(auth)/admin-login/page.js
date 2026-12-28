// admin-login/page.js
import LoginForm from '@/components/auth/LoginForm';

export default function Page() {
  return <LoginForm role="ADMIN" title="Admin sign in" subtitle="Authorized administrators only." />;
}