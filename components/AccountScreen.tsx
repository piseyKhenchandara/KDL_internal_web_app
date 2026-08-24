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
}

export default function AccountScreen({ onBack, onGoHome, onLogout }: AccountScreenProps) {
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
          <h1>សួស្តី សុខ ដារា</h1>
          <p>Sale Rep</p>
        </div>
        <div className={homeStyles.profilePic} onClick={onBack}>
          <img src="/sale.png" alt="Sale Rep" />
        </div>
      </TopBar>

      <div className={styles.bodyScroll}>
        <div className={styles.avatar}>
          <img src="/sale.png" alt="Sale Rep" />
        </div>

        <div className={styles.userName}>Sale Rep</div>
        <div className={styles.userRole}>Sales</div>

        <div className="relative inline-block mx-auto mt-2" ref={wrapRef}>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="flex items-center gap-1.5 text-xs font-medium text-gray-600 bg-gray-100 border border-gray-200 rounded-full px-3 py-1.5 cursor-pointer"
          >
            {district || 'All Districts'}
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
        </div>

        <div className={styles.infoCard}>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>Name</span>
            <span className={styles.infoValue}>Sale Rep</span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>Role</span>
            <span className={styles.infoValue}>Sales</span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>Phone</span>
            <span className={styles.infoValue}>012 345 678</span>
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
          Log Out
        </button>
      </div>
    </div>
  );
}