import React, { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet-routing-machine";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";

interface MapViewProps {
  points: [number, number][];
  onPointsChange: (points: [number, number][]) => void;
  onRouteDataChange: (data: { distance: number; duration: number; transportMode: string }) => void;
  onAwardPoints?: (points: number) => void; // <-- NUEVO
}

const RoutingMachine: React.FC<{
  points: [number, number][];
  transportMode: string;
  onRouteFound: (distance: number, duration: number) => void;
}> = ({ points, transportMode, onRouteFound }) => {
  const map = useMap();
  const routingControlRef = useRef<L.Control | null>(null);

  useEffect(() => {
    if (routingControlRef.current) {
      map.removeControl(routingControlRef.current);
    }

    if (points.length === 2) {
      const control = L.Routing.control({
        waypoints: points.map((p) => L.latLng(p[0], p[1])),
        router: (L as any).Routing.osrmv1({
          serviceUrl: "https://router.project-osrm.org/route/v1",
          profile: transportMode, // driving | cycling | walking
        }),
        lineOptions: { styles: [{ color: "blue", weight: 4 }] } as any,
        addWaypoints: false,
        draggableWaypoints: false,
        fitSelectedRoutes: true,
        createMarker: (i, wp) =>
          L.marker(wp.latLng, {
            icon: L.icon({
              iconUrl: "https://unpkg.com/leaflet/dist/images/marker-icon.png",
              iconSize: [25, 41],
              iconAnchor: [12, 41],
            }),
          }),
      })
        .on("routesfound", (e: any) => {
          const route = e.routes[0];
          onRouteFound(route.summary.totalDistance, route.summary.totalTime);
        })
        .addTo(map);

      routingControlRef.current = control;
    }

    return () => {
      if (routingControlRef.current) {
        map.removeControl(routingControlRef.current);
      }
    };
  }, [points, transportMode, map, onRouteFound]);

  return null;
};

const MapClickHandler: React.FC<{ onAddPoint: (latlng: [number, number]) => void }> = ({
  onAddPoint,
}) => {
  useMap().on("click", (e) => {
    onAddPoint([e.latlng.lat, e.latlng.lng]);
  });
  return null;
};

const MapView: React.FC<MapViewProps> = ({ points, onPointsChange, onRouteDataChange, onAwardPoints }) => {
  const [transportMode, setTransportMode] = useState("driving");
  const [distance, setDistance] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    onRouteDataChange({ distance, duration, transportMode });
  }, [distance, duration, transportMode, onRouteDataChange]);

  const addPoint = (point: [number, number]) => {
    if (points.length >= 2) return;
    const newPoints = [...points, point];
    onPointsChange(newPoints);
    localStorage.setItem("waypoints", JSON.stringify(newPoints));
  };

  // Guardar ruta completa y otorgar puntos
  useEffect(() => {
    if (points.length === 2 && distance > 0) {
      const savedRoutes = JSON.parse(localStorage.getItem("routes") || "[]");
      const newRoute = {
        id: Date.now(),
        points,
        distance,
        duration,
        transportMode,
      };
      localStorage.setItem("routes", JSON.stringify([...savedRoutes, newRoute]));

      // --- SUMAR PUNTOS SI ES CAMINANDO O BICI ---
      if (onAwardPoints && (transportMode === "walking" || transportMode === "cycling")) {
        onAwardPoints(10); // 10 puntos por ruta
      }
    }
  }, [points, distance, duration, transportMode, onAwardPoints]);

  return (
    <div style={{ position: "relative", height: "500px", width: "100%" }}>
      <div
        style={{
          position: "absolute",
          top: "10px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 1000,
          background: "white",
          padding: "6px 12px",
          borderRadius: "8px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
        }}
      >
        <label style={{ marginRight: "8px" }}>Transporte:</label>
        <select value={transportMode} onChange={(e) => setTransportMode(e.target.value)}>
          <option value="driving">Coche</option>
          <option value="cycling">Bicicleta</option>
          <option value="walking">Caminando</option>
        </select>
      </div>

      {distance !== null && duration !== null && (
        <div
          style={{
            position: "absolute",
            bottom: "10px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 1000,
            background: "white",
            padding: "6px 12px",
            borderRadius: "8px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
          }}
        >
          <p>Distancia: {(distance / 1000).toFixed(2)} km</p>
          <p>Tiempo: {(duration / 60).toFixed(1)} min</p>
        </div>
      )}

      <MapContainer center={[2.4448, -76.6147]} zoom={13} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapClickHandler onAddPoint={addPoint} />
        {points.map((pos, index) => (
          <Marker
            key={index}
            position={pos}
            icon={L.icon({ iconUrl: "https://unpkg.com/leaflet/dist/images/marker-icon.png" })}
          />
        ))}
        <RoutingMachine
          points={points}
          transportMode={transportMode}
          onRouteFound={(d, t) => {
            setDistance(d);
            setDuration(t);
          }}
        />
      </MapContainer>
    </div>
  );
};

export default MapView;
