import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'leaflet/dist/leaflet.css';
//import 'leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css';
import Home from './pages/landingPage/Home';
import AdminDashboard from './pages/admin/AdminDashboard';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import DashboardUsuario from './pages/users/UserHome';
import MapView from "./components/map/MapView";
import RouteForm from "./components/forms/RoutesForm";

interface SavedRoute {
  name: string;
  points: [number, number][];
}

function App() {
  const [points, setPoints] = useState<[number, number][]>([]);
  const [routes, setRoutes] = useState<SavedRoute[]>([]);
  const [routeMeta, setRouteMeta] = useState({ distance: 0, duration: 0, transportMode: "driving" });

  useEffect(() => {
    const storedRoutes = localStorage.getItem("routes");
    if (storedRoutes) setRoutes(JSON.parse(storedRoutes));
  }, []);

  const handleSaveRoute = (name: string) => {
    const newRoute = { name, points, ...routeMeta };
    const updatedRoutes = [...routes, newRoute];
    setRoutes(updatedRoutes);
    localStorage.setItem("routes", JSON.stringify(updatedRoutes));
    alert("Ruta guardada en LocalStorage");
  };
  const addRoute = (route: any) => setRoutes(prev => [...prev, route]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route 
          path="/userhome" 
          element={<DashboardUsuario routes={routes} addRoute={addRoute} />} 
        />
        <Route
          path="/mapa"
          element={
            <div className="p-4">
              <RouteForm onSubmit={handleSaveRoute} />
              <MapView  points={points} onPointsChange={setPoints} onRouteDataChange={setRouteMeta} />
            </div>
          }
        />
        {/* <Route path="/map" element={<Map />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
