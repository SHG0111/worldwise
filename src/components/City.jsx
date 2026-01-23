import { Link, useParams } from "react-router-dom";
import ButtonBack from "./ButtonBack";
import styles from "./City.module.css";
import EmojiRef from "./EmojiRef";
import useCities from "../hooks/useCities";
import { useEffect } from "react";
import Spinner from "./Spinner";

const formatDate = (date) =>
  new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
    weekday: "long",
  }).format(new Date(date));

function City() {
  const { getCity, currentCity, isLoading } = useCities();
  const { id } = useParams();

  useEffect(() => {
    getCity(id);
  }, [id]);

  const { cityName, emoji, date, notes } = currentCity;
  return (
    <>
      {isLoading ? (
        <Spinner />
      ) : (
        <>
          <div className={styles.city}>
            <div className={styles.row}>
              <h6>City name</h6>
              <h3>
                {emoji && <EmojiRef emoji={emoji} />}
                {cityName}
              </h3>
            </div>

            <div className={styles.row}>
              <h6>You went to {cityName} on</h6>
              <p>{formatDate(date || null)}</p>
            </div>

            {notes && (
              <div className={styles.row}>
                <h6>Your notes</h6>
                <p>{notes}</p>
              </div>
            )}

            <div className={styles.row}>
              <h6>Learn more</h6>
              <Link
                to={`https://en.wikipedia.org/wiki/${cityName}`}
                target="_blank"
                rel="noreferrer"
              >
                Check out {cityName} on Wikipedia &rarr;
              </Link>
            </div>

            <div>
              {" "}
              <ButtonBack />
            </div>
          </div>
        </>
      )}
    </>
  );
}

export default City;
