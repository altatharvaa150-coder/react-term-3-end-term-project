import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, useMapEvents, useMap } from 'react-leaflet';
import L from 'leaflet';

// Fix for default Leaflet icons in React
import 'leaflet/dist/leaflet.css';

const guessIcon = new L.Icon({
  iconUrl: 'https://cdn.rawgit.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const actualIcon = new L.Icon({
  iconUrl: 'https://cdn.rawgit.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Component to handle map clicks
const ClickHandler = ({ onMapClick, phase }) => {
  useMapEvents({
    click(e) {
      if (phase === 'GUESSING') {
        const { lat, lng } = e.latlng;
        // Wrap longitude to be between -180 and 180 just in case
        let wrappedLng = ((lng + 180) % 360) - 180;
        if (lng < -180) wrappedLng = ((lng - 180) % 360) + 180;

        onMapClick({ lat, lng: wrappedLng });
      }
    },
  });
  return null;
};

// Component to handle map resizing dynamically
const MapResizer = () => {
  const map = useMap();
  useEffect(() => {
    const observer = new ResizeObserver(() => {
      map.invalidateSize();
    });
    const container = map.getContainer();
    observer.observe(container);
    return () => observer.disconnect();
  }, [map]);
  return null;
};

// Component to zoom to show both points correctly
const BoundsFitter = ({ guessPt, actualPt, phase }) => {
  const map = useMap();
  useEffect(() => {
    if (phase === 'RESULT' && guessPt && actualPt) {
      const bounds = L.latLngBounds([guessPt.lat, guessPt.lng], [actualPt.lat, actualPt.lng]);
      map.flyToBounds(bounds, { padding: [50, 50], duration: 1.5 });
    } else if (phase === 'GUESSING') {
      map.setView([20, 0], 2); // Reset back to default zoom
    }
  }, [phase, guessPt, actualPt, map]);
  return null;
};

const Map = ({ phase, selectedPoint, actualPoint, onMapClick }) => {
  const polylineCoords = 
    phase === 'RESULT' && selectedPoint && actualPoint 
    ? [
        [selectedPoint.lat, selectedPoint.lng],
        [actualPoint.lat, actualPoint.lng]
      ] 
    : [];

  return (
    <div className="w-full h-full bg-slate-800 rounded-lg overflow-hidden ring-4 ring-white/10 shadow-2xl">
      <MapContainer 
        center={[20, 0]} 
        zoom={2} 
        minZoom={2}
        className="w-full h-full"
        worldCopyJump={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <ClickHandler onMapClick={onMapClick} phase={phase} />
        <MapResizer />
        <BoundsFitter guessPt={selectedPoint} actualPt={actualPoint} phase={phase} />

        {selectedPoint && (
          <Marker position={[selectedPoint.lat, selectedPoint.lng]} icon={guessIcon} />
        )}
        
        {phase === 'RESULT' && actualPoint && (
          <>
            <Marker position={[actualPoint.lat, actualPoint.lng]} icon={actualIcon} />
            <Polyline positions={polylineCoords} pathOptions={{ color: 'red', weight: 3, dashArray: '5, 10' }} />
          </>
        )}
      </MapContainer>
    </div>
  );
};

export default Map;
