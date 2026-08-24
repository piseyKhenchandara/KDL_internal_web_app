'use client';

import styles from './RoleSelectScreen.module.css';

interface RoleSelectScreenProps {
  onSelectRole: (role: 'depot' | 'sale' | 'admin') => void;
}

const ROLES = [
  {
    key: 'depot' as const,
    title: 'Depot Screen',
    description: 'Manage inventory and stock',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21h18" />
        <path d="M5 21V7l8-4v18" />
        <path d="M19 21V11l-6-4" />
        <path d="M9 9v.01" />
        <path d="M9 12v.01" />
        <path d="M9 15v.01" />
        <path d="M9 18v.01" />
      </svg>
    ),
    color: 'var(--water)',
    bg: 'var(--water-050)',
  },
  {
    key: 'sale' as const,
    title: 'Sale Screen',
    description: 'Create orders and manage outlets',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
    ),
    color: 'var(--red-600)',
    bg: 'var(--red-050)',
  },
  {
    key: 'admin' as const,
    title: 'Admin Screen',
    description: 'Overview and system management',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
    color: 'var(--green)',
    bg: 'var(--green-050)',
  },
];

export default function RoleSelectScreen({ onSelectRole }: RoleSelectScreenProps) {
  return (
    <div className={styles.body}>
      <div className={styles.logo}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      </div>

      <h1 className={styles.heading}>KDL បញ្ជាទិញ</h1>
      <p className={styles.subheading}>Select your role to continue</p>

      <div className={styles.roleList}>
        {ROLES.map((role) => (
          <button
            key={role.key}
            className={styles.roleCard}
            style={{ '--role-color': role.color, '--role-bg': role.bg } as React.CSSProperties}
            onClick={() => onSelectRole(role.key)}
          >
            <div className={styles.roleIcon}>{role.icon}</div>
            <div className={styles.roleInfo}>
              <div className={styles.roleTitle}>{role.title}</div>
              <div className={styles.roleDesc}>{role.description}</div>
            </div>
            <svg className={styles.chevron} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}
