import styles from './IconButton.module.css';

interface IconButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export default function IconButton({ children, onClick, className = '' }: IconButtonProps) {
  return (
    <div className={`${styles.iconbtn} ${className}`} onClick={onClick}>
      {children}
    </div>
  );
}
