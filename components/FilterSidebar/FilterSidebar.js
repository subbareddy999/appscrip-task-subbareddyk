import styles from './FilterSidebar.module.css';

const ChevronDown = () => <span>&#x25BC;</span>;
const ChevronUp = () => <span>&#x25B2;</span>;

export default function FilterSidebar({ isOpen, onClose }) {
  return (
    <aside className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}>
      <div className={styles.header}>
        <button onClick={onClose} className={styles.closeButton}>
          &times;
        </button>
        <h2>Filter</h2>
      </div>
      <div className={styles.filterSection}>
        <button className={styles.sectionToggle}>
          <span>CUSTOMIZABLE</span>
          <ChevronUp />
        </button>
        <div className={styles.sectionContent}>
          <ul>
            <li><label><input type="checkbox" /> All (30)</label></li>
            <li><label><input type="checkbox" /> Yes (10)</label></li>
            <li><label><input type="checkbox" /> No (20)</label></li>
          </ul>
        </div>
      </div>

      <div className={styles.filterSection}>
        <button className={styles.sectionToggle}>
          <span>OCCASION</span> <ChevronDown />
        </button>
      </div>
      <div className={styles.filterSection}>
        <button className={styles.sectionToggle}>
          <span>WORK</span> <ChevronDown />
        </button>
      </div>
      <div className={styles.filterSection}>
        <button className={styles.sectionToggle}>
          <span>FABRIC</span> <ChevronDown />
        </button>
      </div>
    </aside>
  );
}
