'use client';

import { useState } from 'react';
import { useDistrict, KANDAL_DISTRICTS } from '@/lib/DistrictContext';
import OrderCard, { OrderData } from './OrderCard';
import styles from './AccountScreen.module.css';

interface AccountScreenProps {
  onBack: () => void;
  onGoHome: () => void;
  onLogout: () => void;
  name: string;
  roleName: string;
  avatar: string;
  showDistrict?: boolean;
  orders?: OrderData[];
  onUpdateOrderStatus?: (orderId: string, status: string) => void;
  readOnly?: boolean;
  salePhone?: string;
}

export default function AccountScreen({ onBack, onGoHome, onLogout, name, roleName, avatar, showDistrict = false, orders = [], onUpdateOrderStatus, readOnly = false, salePhone }: AccountScreenProps) {
  const { district, setDistrict } = useDistrict();
  const [districtExpanded, setDistrictExpanded] = useState(false);

  return (
    <div className={styles.wrapper}>
      {/* Header */}
      <div className={styles.headerSection}>
        <div className={styles.headerTop}>
          <button className={styles.backBtn} onClick={onBack}>
            <svg viewBox="0 0 24 24">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className={styles.headerTitle}>គណនី</h1>
          <button className={styles.settingsBtn} onClick={onGoHome}>
            <svg viewBox="0 0 24 24">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </button>
        </div>
      </div>

      {/* Profile Card */}
      <div className={styles.profileCard}>
        <div className={styles.avatarWrapper}>
          <div className={styles.avatar}>
            <img src={avatar} alt={name} />
          </div>
          <div className={styles.statusDot} />
        </div>
        <div className={styles.profileInfo}>
          <div className={styles.userName}>{name}</div>
          <span className={styles.userRoleBadge}>{roleName}</span>
        </div>
        {salePhone && (
          <a href={`tel:${salePhone}`} className={styles.callAgentBtn}>
            <div className={styles.callAgentIcon}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#173404" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>
            <span className={styles.callAgentLabel}>ទាក់ទងអ្នកលក់</span>
          </a>
        )}
      </div>

      <div className={styles.bodyScroll}>
        {/* District Selector */}
        {showDistrict && (
          <div className={styles.districtSection}>
            <div
              className={styles.districtDropdown}
              onClick={() => setDistrictExpanded(!districtExpanded)}
            >
              <div className={styles.districtIcon}>
                <svg viewBox="0 0 24 24">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div className={styles.districtHeaderText}>
                <p className={styles.districtLabel}>ជ្រើសរើសស្រុក</p>
                <p className={styles.districtSublabel}>{district || 'ខេត្តកណ្ដាល'}</p>
              </div>
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                stroke="#6b7280"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`${styles.dropdownArrow} ${districtExpanded ? styles.dropdownArrowOpen : ''}`}
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>
            {districtExpanded && (
              <div className={styles.districtGrid}>
                {KANDAL_DISTRICTS.map((d) => (
                  <button
                    key={d}
                    className={`${styles.districtChip} ${d === district ? styles.districtChipActive : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setDistrict(d);
                      setDistrictExpanded(false);
                    }}
                  >
                    {d}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Order History */}
        <div className={styles.orderHistory}>
          <h3 className={styles.orderHistoryTitle}>ប្រវត្តិការកម្មង់</h3>
          {orders.length === 0 ? (
            <p style={{ fontSize: 13, color: '#6b7280', textAlign: 'center', padding: '20px 0' }}>មិនទាន់មានការកម្មង់</p>
          ) : (
            orders.map((order: OrderData) => (
              <OrderCard
                key={order.id}
                order={order}
                onStatusChange={readOnly ? undefined : onUpdateOrderStatus}
              />
            ))
          )}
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
