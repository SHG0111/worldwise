import styles from "./CityList.module.css";
import Spinner from "./Spinner";
import CityItem from "./CityItem";
import Message from "./Message";
import useCities from "../hooks/useCities";

function CityList() {
  const { cities, isLoading } = useCities();
  return isLoading ? (
    <Spinner />
  ) : !cities.length ? (
    <Message message="Add your first city by clicking on a city on the map" />
  ) : (
    <ul className={styles.cityList}>
      {cities.map((city, index) => (
        <CityItem city={city} key={city.id} index={index} />
      ))}
    </ul>
  );
}

export default CityList;
