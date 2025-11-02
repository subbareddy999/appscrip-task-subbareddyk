import Image from 'next/image';
import styles from './ProductCard.module.css';

const WishlistIcon = () => <span>&#x2661;</span>; // ♡

export default function ProductCard({ product }) {
  const seoImageName = product.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <Image
          src={product.image}
          alt={product.title}
          layout="fill"
          objectFit="contain"
          className={`product-image-${seoImageName}`}
        />
        {product.rating.count < 100 && (
          <div className={styles.outOfStock}>OUT OF STOCK</div>
        )}
      </div>
      <div className={styles.info}>
        <h3 className={styles.title}>{product.title}</h3>
        <div className={styles.subtext}>
          <span>Sign in or Create an account to see pricing</span>
          <button className={styles.wishlistButton} aria-label="Add to wishlist">
            <WishlistIcon />
          </button>
        </div>
      </div>
    </div>
  );
}
