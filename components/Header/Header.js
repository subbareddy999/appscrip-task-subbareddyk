import Link from 'next/link';
import { useState } from 'react';
import styles from './Header.module.css';

const SearchIcon = () => <span>&#x1F50D;</span>;
const WishlistIcon = () => <span>&#x2661;</span>;
const CartIcon = () => <span>&#x1F6D2;</span>;
const ProfileIcon = () => <span>&#x1F464;</span>;
const HamburgerIcon = () => <span>&#x2261;</span>;

export default function Header() {
  const [isNavOpen, setIsNavOpen] = useState(false);

  return (
    <header className={styles.header}>
      <button
        className={styles.hamburger}
        onClick={() => setIsNavOpen(!isNavOpen)}
        aria-label="Toggle navigation"
      >
        <HamburgerIcon />
      </button>

      <div className={styles.logo}>
        <Link href="/">LOGO</Link>
      </div>

      <nav className={`${styles.nav} ${isNavOpen ? styles.navOpen : ''}`}>
        <Link href="/shop">SHOP</Link>
        <Link href="/skills">SKILLS</Link>
        <Link href="/stories">STORIES</Link>
        <Link href="/about">ABOUT</Link>
        <Link href="/contact">CONTACT US</Link>
      </nav>

      <div className={styles.utility}>
        <button className={styles.iconButton} aria-label="Search">
          <SearchIcon />
        </button>
        <button className={styles.iconButton} aria-label="Wishlist">
          <WishlistIcon />
        </button>
        <button className={styles.iconButton} aria-label="Shopping Cart">
          <CartIcon />
        </button>
        <button className={`${styles.iconButton} ${styles.hideOnMobile}`} aria-label="Profile">
          <ProfileIcon />
        </button>
        <select className={styles.currencySelector}>
          <option value="ENG">ENG</option>
          <option value="HIN">HIN</option>
        </select>
      </div>
    </header>
  );
}
