'use client';

import { useDistrict, KANDAL_DISTRICTS } from '@/lib/DistrictContext';
import styles from './AccountScreen.module.css';

interface OrderItem {
  name: string;
  qty: number;
  freeQty?: number;
}

interface Order {
  id: string;
  outletName: string;
  items: OrderItem[];
  totalCases: number;
  totalRingpull: number;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}

interface AccountScreenProps {
  onBack: () => void;
  onGoHome: () => void;
  onLogout: () => void;
  name: string;
  roleName: string;
  avatar: string;
  phone?: string;
  showDistrict?: boolean;
  orders?: Order[];
}

const STATUS_LABELS: Record<string, string> = {
  pending: 'កំពុងរង់ចាំ',
  accepted: 'បានទទួល',
  rejected: 'បានបដិសេធ',
};

export default function AccountScreen({ onBack, onGoHome, onLogout, name, roleName, avatar, phone = '012 345 678', showDistrict = true, orders = [] }: AccountScreenProps) {
  const { district, setDistrict } = useDistrict();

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
      </div>

      <div className={styles.bodyScroll}>
        {/* District Selector */}
        {showDistrict && (
          <div className={styles.districtSection}>
            <div className={styles.districtHeader}>
              <div className={styles.districtIcon}>
                <svg viewBox="0 0 24 24">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div className={styles.districtHeaderText}>
                <p className={styles.districtLabel}>ជ្រើសរើសស្រុក</p>
                <p className={styles.districtSublabel}>ខេត្តកណ្ដាល</p>
              </div>
            </div>
            <div className={styles.districtGrid}>
              {KANDAL_DISTRICTS.map((d) => (
                <button
                  key={d}
                  className={`${styles.districtChip} ${d === district ? styles.districtChipActive : ''}`}
                  onClick={() => setDistrict(d)}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Info Card */}
        <div className={styles.infoCard}>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>
              <span className={styles.infoLabelIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </span>
              ឈ្មោះ
            </span>
            <span className={styles.infoValue}>{name}</span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>
              <span className={styles.infoLabelIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
              </span>
              តួនាទី
            </span>
            <span className={styles.infoValue}>{roleName}</span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>
              <span className={styles.infoLabelIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              ទូរស័ព្ទ
            </span>
            <span className={styles.infoValue}>{phone}</span>
          </div>
        </div>

        {/* Order History */}
        {orders.length > 0 && (
          <div className={styles.orderHistory}>
            <div className={styles.orderHistoryTitle}>ប្រវត្តិការកម្មង់</div>
            {orders.map((order) => (
              <div key={order.id} className={styles.orderCard}>
                <div className={styles.orderCardHeader}>
                  <span className={styles.orderCardId}>{order.id}</span>
                  <span className={`${styles.orderCardStatus} ${order.status === 'accepted' ? styles.statusAccepted : order.status === 'rejected' ? styles.statusRejected : styles.statusPending}`}>
                    {STATUS_LABELS[order.status]}
                  </span>
                </div>
                <div className={styles.orderCardItems}>
                  {order.items.map((item, i) => (
                    <span key={i} className={styles.orderCardItem}>
                      {item.name} x{item.qty}{item.freeQty ? ` (+${item.freeQty})` : ''}
                    </span>
                  ))}
                </div>
                <div className={styles.orderCardFooter}>
                  <span>{order.totalCases} cases{order.totalRingpull > 0 && ` + ${order.totalRingpull} RP`}</span>
                  <span>{new Date(order.createdAt).toLocaleDateString('km-KH')}</span>
                </div>
              </div>
            ))}
          </div>
        )}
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
