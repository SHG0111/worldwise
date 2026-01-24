import { useEffect, useState } from "react";

import styles from "./Form.module.css";
import Button from "./Button";
import { useNavigate } from "react-router-dom";
import ButtonBack from "./ButtonBack";
import useUrlPosition from "../hooks/useUrlPosition";
import useCities from "../hooks/useCities";
import EmojiRef from "./EmojiRef";
import Message from "./Message";
import Spinner from "./Spinner";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

function convertToEmoji(countryCode) {
  const codePoints = countryCode
    .toUpperCase()
    .split("")
    .map((char) => 127397 + char.charCodeAt());
  return String.fromCodePoint(...codePoints);
}

function Form() {
  const { addCity } = useCities();
  const [cityName, setCityName] = useState("");
  const [country, setCountry] = useState("");
  const [date, setDate] = useState(new Date());
  const [notes, setNotes] = useState("");
  const navigate = useNavigate();
  const [urlLat, urlLng] = useUrlPosition();
  const [isLoadingGeoCoding, setIsLoadingGeoCoding] = useState(false);
  const BASE_URL = "https://api.bigdatacloud.net/data/reverse-geocode-client";
  const [emoji, setEmoji] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function getCity() {
      try {
        setIsLoadingGeoCoding(true);
        setError(""); // Clear previous errors
        const res = await fetch(
          `${BASE_URL}?latitude=${urlLat}&longitude=${urlLng}`,
        );
        const data = await res.json();
        if (!data.countryName || !data.city) {
          setError("This is not a city");
          setCityName("");
          setCountry("");
          setEmoji("");
        } else {
          setCityName(data.city || data.locality || "");
          setCountry(data.countryName || "");
          setEmoji(convertToEmoji(data.countryCode || ""));
          setError(""); // Clear error if data is valid
        }
      } catch (err) {
        setError("Failed to fetch city data");
      } finally {
        setIsLoadingGeoCoding(false);
      }
    }
    getCity();
  }, [urlLat, urlLng]);

  const handleAddCity = () => {
    const newCity = {
      cityName,
      country,
      emoji,
      date,
      notes,
      position: {
        lat: parseFloat(urlLat),
        lng: parseFloat(urlLng),
      },
      id: cityName.toLowerCase().replaceAll(" ", "-"),
    };
    addCity(newCity);
    navigate("/app");
  };

  return (
    <>
      {isLoadingGeoCoding && <Spinner />}
      {error ? (
        <Message message={error} />
      ) : (
        <form
          className={`${styles.form} ${isLoadingGeoCoding ? styles.loading : ""}`}
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          <div className={styles.row}>
            <EmojiRef emoji={emoji} className={styles.flag} />

            <label htmlFor="cityName">City name</label>
            <input
              id="cityName"
              onChange={(e) => setCityName(e.target.value)}
              value={cityName}
            />
          </div>

          <div className={styles.row}>
            <label htmlFor="date">When did you go to {cityName}?</label>
            <DatePicker
              id="date"
              selected={date}
              onChange={(date) => setDate(date)}
            />
          </div>

          <div className={styles.row}>
            <label htmlFor="notes">Notes about your trip to {cityName}</label>
            <textarea
              id="notes"
              onChange={(e) => setNotes(e.target.value)}
              value={notes}
            />
          </div>

          <div className={styles.buttons}>
            <Button type="primary" onClick={handleAddCity}>
              Add
            </Button>
            <ButtonBack />
          </div>
        </form>
      )}
    </>
  );
}

export default Form;
