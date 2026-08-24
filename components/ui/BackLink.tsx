import styles from './BackLink.module.css';

export default function BackLink({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <div className={styles.backLink} onClick={onClick}>
      {children}
    </div>
  );
}
