import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      {/* ส่วนที่ 1: ชื่อร้าน (อยู่ซ้ายสุด) */}
      <div className={styles.logo}>
        K-BEAUTY
      </div>

      {/* ส่วนที่ 2: เมนู (อยู่ขวาสุด) */}
      <div className={styles.menu}>
        <Link href="/" className={styles.link}>HOME</Link>
        <Link href="/products" className={styles.link}>SHOP</Link>
        <Link href="/best-sellers" className={styles.link}>BEST SELLERS</Link>
        <Link href="/cart" className={styles.link}>CART</Link>
        <Link href="/contact" className={styles.link}>CONTACT</Link>
      </div>
    </nav>
  );
}