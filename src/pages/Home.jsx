import React from "react";
import { machines, stations } from "../data/mockData";

const Home = () => {
  return (
    <div className="p-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Welcome to VP Watch Dashboard
        </h2>
        <p className="text-gray-600 mb-6">
          Select a station from the sidebar to view its devices and manage your
          monitoring infrastructure.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">
              Total Stations
            </h3>
            <p className="text-3xl font-bold text-blue-600">
              {stations.length}
            </p>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-green-900 mb-2">
              Active Devices
            </h3>
            <p className="text-3xl font-bold text-green-600">
              {
                Object.values(machines)
                  .flat()
                  .filter((d) => d.status === "online").length
              }
            </p>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-red-900 mb-2">
              Offline Devices
            </h3>
            <p className="text-3xl font-bold text-red-600">
              {
                Object.values(machines)
                  .flat()
                  .filter((d) => d.status === "offline").length
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
