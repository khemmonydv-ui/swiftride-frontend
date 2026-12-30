import RoleGuard from "@/components/common/RoleGuard";
import { ROLES } from "@/constants/roles";

export default function AdminLayout({ children }) {
  return <RoleGuard allow={[ROLES.ADMIN]}>{children}</RoleGuard>;
}