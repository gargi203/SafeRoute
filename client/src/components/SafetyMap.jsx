import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Circle,
} from "react-leaflet";

import { Icon } from "leaflet";

const userIcon = new Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/447/447031.png",
  iconSize: [40, 40],
});

const hospitalIcon = new Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/2967/2967350.png",
  iconSize: [35, 35],
});

export default function SafetyMap() {

  // Example coordinates (Bhopal)
  const userPosition = [23.2599, 77.4126];

  const unsafeZones = [
    [23.255, 77.41],
    [23.263, 77.418],
  ];

  const hospitals = [
    {
      name: "City Hospital",
      position: [23.262, 77.416],
    },
  ];

  return (
    <section
      id="safety-map"
      className="px-6 md:px-12 py-24"
    >

      <div className="max-w-7xl mx-auto">

        <div className="mb-10">

          <p className="text-accent uppercase tracking-[0.25em] text-xs font-semibold mb-3">
            LIVE SAFETY MAP
          </p>

          <h2 className="font-syne text-5xl font-bold mb-4">
            Real-time safety tracking
          </h2>

          <p className="text-muted text-lg max-w-2xl">
            View your current location, unsafe zones,
            and nearby emergency services.
          </p>

        </div>

        <div className="overflow-hidden rounded-3xl border border-white/10">

          <MapContainer
            center={userPosition}
            zoom={14}
            scrollWheelZoom={true}
            className="h-[600px] w-full z-0"
          >

            <TileLayer
              attribution='&copy; OpenStreetMap contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {/* User Location */}
            <Marker position={userPosition} icon={userIcon}>
              <Popup>
                You are here 📍
              </Popup>
            </Marker>

            {/* Unsafe Zones */}
            {unsafeZones.map((zone, index) => (
              <Circle
                key={index}
                center={zone}
                radius={250}
                pathOptions={{
                  color: "red",
                  fillColor: "red",
                  fillOpacity: 0.3,
                }}
              />
            ))}

            {/* Emergency Services */}
            {hospitals.map((hospital, index) => (
              <Marker
                key={index}
                position={hospital.position}
                icon={hospitalIcon}
              >
                <Popup>
                  {hospital.name} 🏥
                </Popup>
              </Marker>
            ))}

          </MapContainer>

        </div>

      </div>

    </section>
  );
}