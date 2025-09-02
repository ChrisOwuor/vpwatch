import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout ";
import Home from "./pages/Home";
import StationDevices from "./pages/StationDevices";
import DeviceDetail from "./pages/DeviceDetail";



const AppRouter = () => (
  <Router>
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="station/:stationId" element={ <StationDevices/>} />
        <Route
          path="station/:stationId/device/:deviceId"
          element={<DeviceDetail />}
        />
      </Route>
    </Routes>
  </Router>
);

export default AppRouter;
