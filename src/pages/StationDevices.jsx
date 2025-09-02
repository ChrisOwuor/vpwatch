import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { stations, machines } from "../data/mockData";
import DeviceIcon from "../components/DeviceIcon";

const StationDevices = () => {
  const { stationId } = useParams();
  const navigate = useNavigate();
  const station = stations.find((s) => s.id === parseInt(stationId));
  const stationDevices = machines[parseInt(stationId)] || [];

  if (!station) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <h2 className="text-lg font-semibold text-red-900">
            Station Not Found
          </h2>
          <p className="text-red-700">
            The requested station could not be found.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <Link
            to="/"
            className="text-blue-600 hover:text-blue-800 text-sm mb-2 flex items-center"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to Dashboard
          </Link>
          <h2 className="text-2xl font-bold text-gray-900">{station.name}</h2>
          <p className="text-gray-600">{station.location}</p>
        </div>

        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Machines ({stationDevices.length})
          </h3>

          {stationDevices.length === 0 ? (
            <p className="text-gray-500">No Machines found for this station.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {stationDevices.map((device) => (
                <div
                  key={device.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer hover:border-blue-300"
                  onClick={() =>
                    navigate(`/station/${stationId}/device/${device.id}`)
                  }
                >
                  <div className="flex items-center justify-between mb-3">
                    <DeviceIcon
                      type={device.type}
                      className="w-6 h-6 text-gray-600"
                    />
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        device.status === "online"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {device.status}
                    </span>
                  </div>

                  <h4 className="font-semibold text-gray-900 mb-1">
                    {device.name}
                  </h4>
                  <p className="text-sm text-gray-600 capitalize mb-1">
                    {device.type}
                  </p>
                  <p className="text-sm text-gray-500">{device.ip}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StationDevices;
