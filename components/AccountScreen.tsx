'use client';

import { useState, useRef, useEffect } from 'react';
import { useDistrict, KANDAL_DISTRICTS } from '@/lib/DistrictContext';
import TopBar from './ui/TopBar';
import styles from './AccountScreen.module.css';
import homeStyles from './OutletScreen.module.css';

interface AccountScreenProps {
  onBack: () => void;
  onGoHome: () => void;
  onLogout: () => void;
  name: string;
  roleName: string;
  avatar: string;
  phone?: string;
  greeting?: string;
  showDistrict?: boolean;
}

export default function AccountScreen({ onBack, onGoHome, onLogout, name, roleName, avatar, phone = '012 345 678', greeting, showDistrict = true }: AccountScreenProps) {
  const { district, setDistrict } = useDistrict();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={styles.wrapper}>
      <TopBar>
        <img
          src="/image.png"
          alt="KDL"
          className={homeStyles.logo}
          onClick={onGoHome}
          style={{ cursor: 'pointer' }}
        />
        <div className={homeStyles.center}>
          <h1>{greeting || 'សួស្តី'}</h1>
          <p>{roleName}</p>
        </div>
        <div className={homeStyles.profilePic} onClick={onBack}>
          <img src={avatar} alt={name} />
        </div>
      </TopBar>

      <div className={styles.bodyScroll}>
        {/* Avatar with online indicator */}
        <div className={styles.avatarWrapper}>
          <div className={styles.avatar}>
            <img src={avatar} alt={name} />
          </div>
          <div className={styles.statusDot} />
        </div>

        <div className={styles.userName}>{name}</div>
        <div className={styles.userRole}>{roleName}</div>

        {/* District selector */}
        {showDistrict && <div className="relative inline-block mx-auto mt-2" ref={wrapRef}>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="flex items-center gap-1.5 text-xs font-medium text-gray-600 bg-gray-100 border border-gray-200 rounded-full px-3 py-1.5 cursor-pointer"
          >
            {district || 'គ្រប់ស្រុក'}
            <svg
              className={`w-3 h-3 text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>

          {open && (
            <ul className="absolute top-[calc(100%+6px)] left-1/2 -translate-x-1/2 w-[200px] max-h-[260px] overflow-y-auto bg-white border border-gray-200 rounded-xl shadow-lg p-1.5 list-none m-0 z-20">
              {KANDAL_DISTRICTS.map((d) => (
                <li key={d}>
                  <button
                    type="button"
                    onClick={() => {
                      setDistrict(d);
                      setOpen(false);
                    }}
                    className={`block w-full text-left text-xs rounded-lg px-2.5 py-2 cursor-pointer ${
                      d === district
                        ? 'bg-red-700 text-white'
                        : 'text-gray-800 hover:bg-gray-100'
                    }`}
                  >
                    {d}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>}

        {/* Info card with icons */}
        <div className={styles.infoCard}>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              ឈ្មោះ
            </span>
            <span className={styles.infoValue}>{name}</span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
              </svg>
              តួនាទី
            </span>
            <span className={styles.infoValue}>{roleName}</span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              ទូរស័ព្ទ
            </span>
            <span className={styles.infoValue}>{phone}</span>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <button className={styles.logoutBtn} onClick={onLogout}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          ចាកចេញ
        </button>
      </div>
    </div>
  );
}
