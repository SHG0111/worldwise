import { Link } from "react-router-dom";
import styles from "./CityItem.module.css";
import EmojiRef from "./EmojiRef";
import useCities from "../hooks/useCities";

function CityItem({ city, index }) {
  const { currentCity, deleteCity } = useCities();
  const { cityName, emoji, date, id, position } = city;
  const { cities, setCities } = useCities();

  const formatDate = (date) => {
    return new Intl.DateTimeFormat("en", {
      day: "numeric",
      month: "long",
      year: "numeric",
      weekday: "long",
    }).format(new Date(date));
  };
  return (
    <li
      className={`${styles.cityItem} ${id === currentCity.id ? styles.cityItemActive : ""}`}
    >
      <Link to={`${id}?lat=${position.lng}&lng=${position.lat}`}>
        <EmojiRef className={styles.emoji} emoji={emoji} />
        <h3 className={styles.name}>{cityName}</h3>
        <time className={styles.date}>{formatDate(date)}</time>
      </Link>
      <button
        className={styles.deleteBtn}
        onClick={() => {
          window.confirm("Are you sure you want to delete this city?") &&
            setCities(cities.filter((c) => c.id !== id));
          deleteCity(id);
          window.location.reload();
        }}
      >
        &times;
      </button>
    </li>
  );
}

export default CityItem;
