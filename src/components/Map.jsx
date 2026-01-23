import { useNavigate, useSearchParams } from "react-router-dom";
import styles from "./Map.module.css";
import Button from "./Button";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  useMapEvent,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";
import "leaflet-defaulticon-compatibility";
import { useEffect, useEffectEvent, useState } from "react";
import useCities from "../hooks/useCities";
import EmojiRef from "./EmojiRef";
import { useGeolocation } from "../hooks/useGeoLocation";
function Map() {
  const { cities } = useCities();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [mapPosition, setMapPosition] = useState([]);
  const mapLat = searchParams.get("lat");
  const mapLng = searchParams.get("lng");
  const {
    isLoading: isLoadingGeoPosition,
    position: geoPosition,
    getPosition: getGeoPosition,
  } = useGeolocation();
  useEffectEvent(() => {
    if (mapLat && mapLng)
      setMapPosition([parseFloat(mapLat), parseFloat(mapLng)]);
  }, [mapLat, mapLng]);

  const hasValidPosition =
    (mapLat && mapLng) || (cities.length > 0 && cities[0]?.position);
  const defaultCenter =
    mapPosition.length > 0
      ? mapPosition
      : cities[0]?.position
        ? [cities[0].position.lat, cities[0].position.lng]
        : [mapLat, mapLng];
  useEffectEvent(() => {
    if (geoPosition) {
      setMapPosition([geoPosition.lat, geoPosition.lng]);
      navigate("form?lat=" + geoPosition.lat + "&lng=" + geoPosition.lng);
    }
  }, [geoPosition]);
  return (
    <div className={styles.mapContainer}>
      {hasValidPosition ? (
        <>
          <Button
            type="position"
            disabled={isLoadingGeoPosition}
            onClick={getGeoPosition}
          >
            {isLoadingGeoPosition ? "Loading..." : "Use my location"}
          </Button>
          <MapContainer
            center={defaultCenter}
            zoom={6}
            style={{ height: "100%", width: "100%" }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {cities.map(
              (city) =>
                city.position && (
                  <Marker
                    key={city.id}
                    position={[city.position.lat, city.position.lng]}
                  >
                    <Popup>
                      <EmojiRef emoji={city.emoji} />
                      {city.cityName}
                    </Popup>
                  </Marker>
                ),
            )}
            <ChangeCenter mapLat={mapLat} mapLng={mapLng} />
            <DetectClick />
          </MapContainer>
        </>
      ) : (
        <div>No location selected</div>
      )}
    </div>
  );
}

function ChangeCenter({ mapLat, mapLng }) {
  const map = useMap();

  useEffect(() => {
    if (mapLat && mapLng) {
      map.setView([parseFloat(mapLat), parseFloat(mapLng)], 13);
    }
  }, [map, mapLat, mapLng]);

  return null;
}
const DetectClick = () => {
  const navigate = useNavigate();
  useMapEvent({
    click: (e) => navigate("form?lat=" + e.latlng.lat + "&lng=" + e.latlng.lng),
  });

  return null;
};
export default Map;
