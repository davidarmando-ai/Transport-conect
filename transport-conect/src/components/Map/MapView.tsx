import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import { motion, AnimatePresence } from 'framer-motion';
import type { LiveTrip } from '../../types';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet default marker icon
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const busIcon = L.divIcon({
  className: 'bus-marker',
  html: '<div class="bus-marker-inner"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="#2e7eea" stroke="white" stroke-width="2"><path d="M8 6v6m7-6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/></svg></div>',
  iconSize: [36, 36],
  iconAnchor: [18, 18],
});

const schoolIcon = L.divIcon({
  className: 'school-marker',
  html: '<div class="school-marker-inner"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#92400e" stroke="white" stroke-width="2"><path d="M14 21v-3a2 2 0 0 0-4 0v3m8-16.067V21M4 6l7.106-3.79a2 2 0 0 1 1.788 0L20 6"/><path d="m6 11l-3.52 2.147a1 1 0 0 0-.48.854V19a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a1 1 0 0 0-.48-.853L18 11M6 4.933V21"/><circle cx="12" cy="9" r="2"/></svg></div>',
  iconSize: [40, 40],
  iconAnchor: [20, 20],
});

const positions: Record<string, [number, number]> = {
  'Bus #01': [40.7128, -74.006],
  'Bus #04': [40.7282, -73.7949],
  'Bus #07': [40.7484, -73.9857],
  'Bus #09': [40.7061, -74.0087],
};

const routePaths: Record<string, [number, number][]> = {
  'Route A – Northside': [
    [40.7128, -74.006], [40.718, -74.008], [40.722, -74.012],
    [40.726, -74.01], [40.73, -74.015], [40.725, -74.02],
    [40.718, -74.018], [40.7128, -74.006],
  ],
  'Route B – Eastview': [
    [40.7282, -73.7949], [40.732, -73.79], [40.736, -73.795],
    [40.732, -73.8], [40.728, -73.798], [40.7282, -73.7949],
  ],
  'Route C – Hillside': [
    [40.7484, -73.9857], [40.752, -73.982], [40.756, -73.986],
    [40.754, -73.99], [40.75, -73.992], [40.748, -73.989],
    [40.7484, -73.9857],
  ],
  'Route D – Westend': [
    [40.7061, -74.0087], [40.703, -74.012], [40.698, -74.015],
    [40.694, -74.01], [40.69, -74.014], [40.686, -74.01],
    [40.69, -74.006], [40.695, -74.004], [40.7, -74.005],
    [40.7061, -74.0087],
  ],
};

interface MapViewProps {
  trips: LiveTrip[];
  visible: boolean;
  onClose: () => void;
}

export function MapView({ trips, visible, onClose }: MapViewProps) {
  const center: [number, number] = [40.72, -73.99];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="map-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="map-wrapper"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <div className="map-header">
              <h3>Live Fleet Map</h3>
              <button className="modal-close" onClick={onClose}>✕</button>
            </div>
            <div className="map-body">
              <MapContainer
                center={center}
                zoom={13}
                style={{ height: '100%', width: '100%', borderRadius: '0 0 16px 16px' }}
                zoomControl={true}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[40.72, -73.99]} icon={schoolIcon}>
                  <Popup>Maplewood Academy<br />Main Campus</Popup>
                </Marker>
                {trips.map((trip) => {
                  const pos = positions[trip.busNumber];
                  const path = routePaths[trip.routeName];
                  return (
                    <span key={trip.id}>
                      {pos && (
                        <Marker position={pos} icon={busIcon}>
                          <Popup>
                            <strong>{trip.busNumber}</strong><br />
                            Driver: {trip.driverName}<br />
                            {trip.routeName}<br />
                            {trip.studentsAboard} students aboard<br />
                            ETA: {trip.eta}
                          </Popup>
                        </Marker>
                      )}
                      {path && (
                        <Polyline
                          positions={path}
                          color="#2e7eea"
                          weight={3}
                          opacity={0.5}
                          dashArray="8 4"
                        />
                      )}
                    </span>
                  );
                })}
              </MapContainer>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
