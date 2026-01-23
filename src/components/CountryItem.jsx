import { Link } from "react-router-dom";
import styles from "./CountryItem.module.css";
import EmojiRef from "./EmojiRef";

function CountryItem({ country }) {
  const { cityName, emoji, id } = country;

  return (
    <li>
      <Link to={`${id}`} className={styles.countryItem}>
        <EmojiRef className={styles.emoji} emoji={emoji} />
        <span>{cityName}</span>
      </Link>
    </li>
  );
}

export default CountryItem;
