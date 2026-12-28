import RoleGuard from "@/components/common/RoleGuard";
import { ROLES } from "@/constants/roles";

export default function StaffLayout({ children }) {
  return <RoleGuard allow={[ROLES.STAFF]}>{children}</RoleGuard>;
}