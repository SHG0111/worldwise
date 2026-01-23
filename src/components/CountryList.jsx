import styles from "./CountryList.module.css";
import Spinner from "./Spinner";

import CountryItem from "./CountryItem";
import Message from "./Message";
import useCities from "../hooks/useCities";

function CountryList() {
  const { cities, isLoading } = useCities();
  const countries = cities
    .filter((city, index, self) => {
      return index === self.findIndex((c) => c.country === city.country);
    })
    .map((city) => {
      (city.country, city.emoji, city.id);
      return city;
    });
  // console.log(countries);
  return isLoading ? (
    <Spinner />
  ) : !cities.length ? (
    <Message message="Add your first city by clicking on a city on the map" />
  ) : (
    <>
      <ul className={styles.countryList}>
        {countries.map((country) => (
          <CountryItem country={country} key={country.id} />
        ))}
      </ul>
    </>
  );
}

export default CountryList;
