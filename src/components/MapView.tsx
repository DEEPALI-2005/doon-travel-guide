import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface TripItem {
  poi_id: string;
  poi_name: string;
}

interface Props {
  items: TripItem[];
  city: string;
}

const CITY_CENTERS: Record<string, [number, number]> = {
  Dehradun: [30.8245, 78.0345],
  Mussoorie: [30.4598, 78.0644],
  Rishikesh: [30.0869, 78.2676],
};

const customIcon = new Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

export default function MapView({ items, city }: Props) {
  const center = CITY_CENTERS[city] || CITY_CENTERS.Dehradun;

  return (
    <div className="h-80 rounded-lg overflow-hidden">
      <MapContainer center={center} zoom={12} className="h-full w-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {items.map((item) => (
          <Marker key={item.poi_id} position={center} icon={customIcon}>
            <Popup>{item.poi_name}</Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}