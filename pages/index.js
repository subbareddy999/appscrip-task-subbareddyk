import Head from 'next/head';
import { useState } from 'react';
import FilterSidebar from '../components/FilterSidebar/FilterSidebar';
import Footer from '../components/Footer/Footer';
import Header from '../components/Header/Header';
import ProductCard from '../components/ProductCard/ProductCard';
import styles from '../styles/Home.module.css';


export default function Home({ products }) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Product List",
    "description": "Discover our products.",
    "itemListElement": products.map((product, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Product",
        "name": product.title,
        "image": product.image,
        "description": product.description,
        "sku": product.id,
        "offers": {
          "@type": "Offer",
          "priceCurrency": "USD",
          "price": product.price,
          "availability": "https://schema.org/InStock"
        }
      }
    }))
  };

  return (
    <>
      <Head>
        <title>Discover Our Products - metta muse</title>
        <meta
          name="description"
          content="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </Head>

      <div className={styles.pageWrapper}>
        <Header />

        <FilterSidebar isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} />

        <main className="main-container">

          <div className={styles.titleArea}>

            <h1>DISCOVER OUR PRODUCTS</h1>
            <h2>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</h2>
          </div>


          <div className={styles.filterBar}>
            <div className={styles.filterControls}>
              <span>{products.length} ITEMS</span>
              <button
                className={styles.filterToggle}
                onClick={() => setIsFilterOpen(!isFilterOpen)}
              >
                {isFilterOpen ? 'HIDE FILTER' : 'SHOW FILTER'}
              </button>
              <button
                className={styles.mobileFilterButton}
                onClick={() => setIsFilterOpen(!isFilterOpen)}
              >
                FILTER
              </button>
            </div>
            <select className={styles.sortDropdown}>
              <option value="recommended">RECOMMENDED</option>
              <option value="newest">NEWEST</option>
              <option value="popular">POPULAR</option>
              <option value="price-high">PRICE: HIGH TO LOW</option>
              <option value="price-low">PRICE: LOW TO HIGH</option>
            </select>
          </div>
          <div
            className={`${styles.productGrid} ${isFilterOpen ? styles.gridWithFilter : ''}`}>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}

export async function getServerSideProps(context) {
  const res = await fetch('https://fakestoreapi.com/products');
  const products = await res.json();

  if (!products) {
    return { props: { products: [] } };
  }

  return {
    props: {
      products,
    },
  };
}
