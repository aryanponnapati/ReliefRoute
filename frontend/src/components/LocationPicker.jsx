
import { useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";
import { MapPin, LocateFixed } from "lucide-react";
import "leaflet/dist/leaflet.css";

const HYDERABAD_CENTER = [17.385, 78.4867];

const markerIcon = new L.Icon({
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function MapClickHandler({ onSelect }) {
  useMapEvents({
    click(event) {
      onSelect({
        latitude: event.latlng.lat,
        longitude: event.latlng.lng,
      });
    },
  });

  return null;
}

export default function LocationPicker({
  value,
  onChange,
}) {
  const [location, setLocation] = useState(
    value || {
      latitude: HYDERABAD_CENTER[0],
      longitude: HYDERABAD_CENTER[1],
    }
  );

  function selectLocation(newLocation) {
    setLocation(newLocation);
    onChange?.(newLocation);
  }

  function resetLocation() {
    selectLocation({
      latitude: HYDERABAD_CENTER[0],
      longitude: HYDERABAD_CENTER[1],
    });
  }

  return (
    <div className="space-y-3">
      <div>
        <h3 className="flex items-center gap-2 font-semibold text-slate-800">
          <MapPin size={19} className="text-emerald-600" />
          Select complaint location
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Click the exact location where the civic issue occurred.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200">
        <MapContainer
          center={HYDERABAD_CENTER}
          zoom={12}
          minZoom={10}
          maxZoom={18}
          scrollWheelZoom
          style={{
            height: "380px",
            width: "100%",
          }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <MapClickHandler onSelect={selectLocation} />

          <Marker
            position={[
              location.latitude,
              location.longitude,
            ]}
            icon={markerIcon}
          />
        </MapContainer>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-emerald-50 p-4">
        <div>
          <p className="text-sm font-semibold text-emerald-900">
            Selected coordinates
          </p>
          <p className="mt-1 text-xs text-emerald-800">
            Latitude: {location.latitude.toFixed(6)}
          </p>
          <p className="text-xs text-emerald-800">
            Longitude: {location.longitude.toFixed(6)}
          </p>
        </div>

        <button
          type="button"
          onClick={resetLocation}
          className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-white px-3 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-100"
        >
          <LocateFixed size={16} />
          Reset location
        </button>
      </div>
    </div>
  );
}
