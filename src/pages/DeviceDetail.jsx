import React from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { stations, machines } from "../data/mockData";
import DeviceIcon from "../components/DeviceIcon";
import PerformanceMetrics from "../components/PerformanceMetrics";

const DeviceDetail = () => {
  const { stationId, deviceId } = useParams();
  const station = stations.find((s) => s.id === parseInt(stationId));
  const device = machines[parseInt(stationId)]?.find(
    (d) => d.id === parseInt(deviceId)
  );

  if (!station || !device) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <h2 className="text-lg font-semibold text-red-900">
            Device Not Found
          </h2>
          <p className="text-red-700">
            The requested device could not be found.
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
            to={`/station/${stationId}`}
            className="text-blue-600 hover:text-blue-800 text-sm mb-2 flex items-center"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to {station.name}
          </Link>
          <div className="flex items-center">
            <DeviceIcon
              type={device.type}
              className="w-8 h-8 text-gray-600 mr-3"
            />
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {device.name}
              </h2>
              <p className="text-gray-600 capitalize">
                {device.type} at {station.name}
              </p>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Device Information
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Status:</span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      device.status === "online"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {device.status}
                  </span>
                </div>

                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Type:</span>
                  <span className="capitalize text-gray-900">
                    {device.type}
                  </span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-600">Location:</span>
                  <span className="text-gray-900">{station.location}</span>
                </div>
              </div>
            </div>
          </div>
          <PerformanceMetrics />

          <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Recent Activity
            </h3>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="space-y-3 text-sm">
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">Last restart:</span>
                  <span className="text-gray-900">2 hours ago</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">
                    Last configuration change:
                  </span>
                  <span className="text-gray-900">1 day ago</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-600">Last maintenance:</span>
                  <span className="text-gray-900">1 week ago</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-4">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Configure Device
            </button>
            <button className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">
              Restart Device
            </button>
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
              Run Diagnostics
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeviceDetail;
