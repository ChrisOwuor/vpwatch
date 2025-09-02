import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const PerformanceMetrics = () => {
  const [metrics, setMetrics] = useState({
    uptime: "99.2%",
    cpu: 0,
    memory: 0,
    network: 0,
  });

  const [history, setHistory] = useState([]);

  useEffect(() => {
    const fetchData = () => {
      // Example simulated data fetch
      const newData = {
        uptime: "99.2%",
        cpu: Math.floor(Math.random() * 100), // %
        memory: Math.floor(Math.random() * 100), // %
        network: Math.floor(Math.random() * 50), // Mbps
        timestamp: new Date().toLocaleTimeString(),
      };

      setMetrics({
        uptime: newData.uptime,
        cpu: newData.cpu,
        memory: newData.memory,
        network: `${newData.network} Mbps`,
      });

      setHistory((prev) => [...prev.slice(-19), newData]); // keep last 20 data points
    };

    const interval = setInterval(fetchData, 20000); // fetch every 20s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      {/* Current Metrics */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Performance Metrics
        </h3>
        <div className="space-y-3">
          <div className="flex justify-between py-2 border-b border-gray-100">
            <span className="text-gray-600">Uptime:</span>
            <span className="text-gray-900">{metrics.uptime}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-100">
            <span className="text-gray-600">CPU Usage:</span>
            <span className="text-gray-900">{metrics.cpu}%</span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-100">
            <span className="text-gray-600">Memory:</span>
            <span className="text-gray-900">{metrics.memory}%</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-gray-600">Network Load:</span>
            <span className="text-gray-900">{metrics.network}</span>
          </div>
        </div>
      </div>

      {/* CPU Usage Graph */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          CPU Usage Over Time
        </h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={history}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="timestamp" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="cpu"
              stroke="#3b82f6"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Memory Graph */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Memory Usage Over Time
        </h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={history}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="timestamp" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="memory"
              stroke="#10b981"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Network Graph */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Network Load Over Time
        </h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={history}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="timestamp" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="network"
              stroke="#f59e0b"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PerformanceMetrics;
