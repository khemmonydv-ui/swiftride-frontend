// staff-login/page.js
import LoginForm from '@/components/auth/LoginForm';

export default function Page() {
  return <LoginForm role="STAFF" title="Staff sign in" subtitle="Authorized staff only." />;
}