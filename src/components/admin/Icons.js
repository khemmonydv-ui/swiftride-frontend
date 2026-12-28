function Icon({ children, className = "size-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {children}
    </svg>
  );
}export const SearchIcon = (p) => <Icon {...p}><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></Icon>;
export const EyeIcon = (p) => <Icon {...p}><path d="M2 12s3.500-7 10-7 10 7 10 7-3.500 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></Icon>;
export const EditIcon = (p) => <Icon {...p}><path d="M4 20h4L19 9l-4-4L4 16z M13.500 6.500l4 4" /></Icon>;
export const TrashIcon = (p) => <Icon {...p}><path d="M4 7h16 M9 7V4h6v3 M6 7l1 13h10l1-13 M10 11v6 M14 11v6" /></Icon>;
export const CloseIcon = (p) => <Icon {...p}><path d="M6 6l12 12 M18 6L6 18" /></Icon>;
export const UserIcon = (p) => <Icon {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0116 0" /></Icon>;


export const LogoIcon = (p) => <Icon {...p}><path d="M5 4l15 8-15 8 3-8z M8 12h5" /></Icon>;
export const OverviewIcon = (p) => <Icon {...p}><path d="M4 4h6v8H4z M14 4h6v5h-6z M14 13h6v7h-6z M4 16h6v4H4z" /></Icon>;
export const BusIcon = (p) => <Icon {...p}><path d="M4 6h16v11H4z M4 12h16 M9 6v6 M15 6v6 M7 17v2 M17 17v2" /></Icon>;
export const RouteIcon = (p) => <Icon {...p}><circle cx="6" cy="18" r="2.5" /><circle cx="18" cy="6" r="2.5" /><path d="M8.5 18H16a3 3 0 000-6H8a3 3 0 010-6h7.5" /></Icon>;
export const CalendarIcon = (p) => <Icon {...p}><path d="M4 6h16v14H4z M4 10h16 M8 3v5 M16 3v5" /></Icon>;
export const BookingIcon = (p) => <Icon {...p}><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z M9 8h6 M9 12h6" /></Icon>;
export const UsersIcon = (p) => <Icon {...p}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0113 0 M16 5a3.5 3.5 0 010 6.5 M18 14.5a6 6 0 013.5 5.5" /></Icon>;
export const ShieldIcon = (p) => <Icon {...p}><path d="M12 3l8 3v5c0 5-3.500 8.500-8 10-4.500-1.500-8-5-8-10V6z M9 12l2 2 4-4" /></Icon>;
export const DollarIcon = (p) => <Icon {...p}><circle cx="12" cy="12" r="9" /><path d="M15 9c-.5-1-1.600-1.500-3-1.500-1.700 0-3 .9-3 2.200 0 3 6 1.600 6 4.600 0 1.300-1.300 2.200-3 2.200-1.500 0-2.700-.6-3.200-1.700 M12 6v1.500 M12 16.500V18" /></Icon>;
export const BellIcon = (p) => <Icon {...p}><path d="M6 16V11a6 6 0 0112 0v5l2 2H4z M10 21h4" /></Icon>;
export const PlusIcon = (p) => <Icon {...p}><path d="M12 5v14 M5 12h14" /></Icon>;
export const ArrowLeftIcon = (p) => <Icon {...p}><path d="M20 12H4 M10 6l-6 6 6 6" /></Icon>;
export const ArrowRightIcon = (p) => <Icon {...p}><path d="M4 12h16 M14 6l6 6-6 6" /></Icon>;
export const ChevronDownIcon = (p) => <Icon {...p}><path d="M6 9l6 6 6-6" /></Icon>;
export const SettingsIcon = (p) => <Icon {...p}><circle cx="12" cy="12" r="3" /><path d="M12 3v3 M12 18v3 M3 12h3 M18 12h3 M5.600 5.600l2.100 2.100 M16.300 16.300l2.100 2.100 M5.600 18.400l2.100-2.100 M16.300 7.700l2.100-2.100" /></Icon>;