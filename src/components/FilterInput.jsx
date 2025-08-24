import styles from "./FilterInput.module.css";

const FilterInput = ({ filter, setFilter }) => {
  return (
    <input
      type="text"
      className={styles.input}
      value={filter}
      onChange={(e) => setFilter(e.target.value)}
      placeholder="Filter by name..."
    />
  );
};

export default FilterInput;
