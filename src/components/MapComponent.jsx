import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

const MapComponent = () => {
  const position = [28.6139, 77.2090]; // Replace with your latitude & longitude (Delhi, example)

  return (
    <div className="w-full h-96 mt-8">
      <MapContainer center={position} zoom={13} scrollWheelZoom={false} className="w-full h-full rounded-lg">
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        <Marker position={position}>
          <Popup>Noida</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};

export default MapComponent;
