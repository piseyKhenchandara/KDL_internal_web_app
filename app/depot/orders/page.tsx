'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/AppContext';
import TopBar from '@/components/ui/TopBar';
import styles from '@/components/DepotScreen.module.css';
import orderStyles from './OrdersPage.module.css';

const STATUS_LABELS: Record<string, string> = {
  pending: 'កំពុងរង់ចាំ',
  accepted: 'បានទទួល',
  completed: 'ដឹកជញ្ជូនរួចរាល់',
  rejected: 'បានបដិសេធ',
};

export default function DepotOrdersPage() {
  const router = useRouter();
  const { orders, updateOrderStatus, updateOrderNote } = useApp();
  const [delayNote, setDelayNote] = useState('');
  const [activeOrderId, setActiveOrderId] = useState<string | null>(null);

  // Filter to show accepted orders (depot needs to act on these)
  const activeOrders = orders.filter(o => o.status === 'accepted');

  const handleDelay = (orderId: string) => {
    const note = delayNote.trim() || 'រង់ចាំស្តុក';
    updateOrderNote(orderId, note);
    setDelayNote('');
    setActiveOrderId(null);
  };

  const handleComplete = (orderId: string) => {
    updateOrderStatus(orderId, 'completed');
    updateOrderNote(orderId, '');
  };

  return (
    <div className={styles.wrapper}>
      <TopBar style={{ alignItems: 'center' }}>
        <img src="/image.png" alt="KDL" className={styles.logo} />
        <div className={styles.titleArea}>
          <div className={styles.outletName}>បញ្ជីការកម្មង់</div>
          <div className={styles.outletMeta}>ដេប៉ូឆ្នើម</div>
        </div>
        <div className={styles.profilePic} onClick={() => router.push('/depot/account')}>
          <img src="/depot_profile.webp" alt="Depot" />
        </div>
      </TopBar>

      {/* Tab navigation */}
      <div className={styles.tabSwitch}>
        <button
          className={styles.tabBtn}
          onClick={() => router.push('/depot/order')}
        >
          <img src="/ringpull_tab.png" alt="កម្មង់" className={styles.tabIcon} />
          កម្មង់
        </button>
        <button className={`${styles.tabBtn} ${styles.tabActive}`}>
          <img src="/drink_product_tab.png" alt="បញ្ជី" className={styles.tabIcon} />
          បញ្ជីកម្មង់
          {activeOrders.length > 0 && <span className={styles.tabBadge}>{activeOrders.length}</span>}
        </button>
      </div>

      <div className={styles.bodyScroll}>
        {activeOrders.length === 0 ? (
          <div className={orderStyles.empty}>
            <p>មិនមានការកម្មង់ដែលត្រូវដំណើរការ</p>
            <button className={orderStyles.backBtn} onClick={() => router.push('/depot/order')}>
              ត្រឡប់ទៅកម្មង់
            </button>
          </div>
        ) : (
          <div className={orderStyles.list}>
            {activeOrders.map((order) => (
              <div key={order.id} className={orderStyles.card}>
                <div className={orderStyles.cardHeader}>
                  <span className={orderStyles.cardId}>{order.id}</span>
                  <span className={`${orderStyles.cardStatus} ${orderStyles.statusAccepted}`}>
                    {STATUS_LABELS[order.status]}
                  </span>
                </div>

                <div className={orderStyles.cardItems}>
                  {order.items.map((item, i) => (
                    <div key={i} className={orderStyles.cardItem}>
                      <span>{item.name}{item.freeQty ? ` (+${item.freeQty} ថែម)` : ''}</span>
                      <span>x{item.qty}</span>
                    </div>
                  ))}
                </div>

                <div className={orderStyles.cardTotal}>
                  <span>{order.totalCases} កេស{order.totalRingpull > 0 && ` + ${order.totalRingpull} កង់`}</span>
                  <span>{new Date(order.createdAt).toLocaleDateString('km-KH')}</span>
                </div>

                {order.note && (
                  <div className={orderStyles.cardNote}>
                    <span>📝 {order.note}</span>
                  </div>
                )}

                {/* Actions */}
                <div className={orderStyles.cardActions}>
                  {activeOrderId === order.id ? (
                    <div className={orderStyles.delayForm}>
                      <input
                        type="text"
                        placeholder="មូលហេតុ (ឧ. រង់ចាំស្តុកថ្ងៃស្អែក)"
                        value={delayNote}
                        onChange={(e) => setDelayNote(e.target.value)}
                        className={orderStyles.delayInput}
                      />
                      <button className={orderStyles.confirmDelayBtn} onClick={() => handleDelay(order.id)}>
                        បញ្ជាក់
                      </button>
                      <button className={orderStyles.cancelBtn} onClick={() => setActiveOrderId(null)}>
                        បោះបង់
                      </button>
                    </div>
                  ) : (
                    <div className={orderStyles.actionRow}>
                      <button className={orderStyles.delayBtn} onClick={() => setActiveOrderId(order.id)}>
                        រង់ចាំស្តុក
                      </button>
                      <button className={orderStyles.completeBtn} onClick={() => handleComplete(order.id)}>
                        ដឹកជញ្ជូនរួចរាល់
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
