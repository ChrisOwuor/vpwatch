import React from "react";
import { useParams, useLocation } from "react-router-dom";
import { Menu } from "lucide-react";
import { stations, machines } from "../data/mockData";

const Header = ({ setIsSidebarOpen }) => {
  const { stationId, deviceId } = useParams();
  const location = useLocation();

  const getPageTitle = () => {
    if (location.pathname === "/") {
      return "Machine Management";
    }

    if (stationId && !deviceId) {
      const station = stations.find((s) => s.id === parseInt(stationId));
      return station ? `${station.name} - Devices` : "Station";
    }

    if (stationId && deviceId) {
      const station = stations.find((s) => s.id === parseInt(stationId));
      const device = machines[parseInt(stationId)]?.find(
        (d) => d.id === parseInt(deviceId)
      );
      return device && station ? `${device.name} - ${station.name}` : "Device";
    }

    return "Machine Management";
  };

  return (
    <header className="bg-white border-b border-gray-200 p-4">
      <div className="flex items-center">
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="lg:hidden mr-4 text-gray-600 hover:text-gray-900"
        >
          <Menu className="w-6 h-6" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">{getPageTitle()}</h1>
      </div>
    </header>
  );
};

export default Header;
