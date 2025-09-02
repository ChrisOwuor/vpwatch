import React from "react";
import { Cog, Gauge, Cpu, Zap, Droplet } from "lucide-react";

const DeviceIcon = ({ type, className = "w-5 h-5" }) => {
  switch (type) {
    case "motor":
      return <Cog className={className} />;
    case "sensor":
      return <Gauge className={className} />;
    case "plc":
      return <Cpu className={className} />;
    case "power":
      return <Zap className={className} />;
    case "pump":
      return <Droplet className={className} />;
    default:
      return <Cog className={className} />;
  }
};

export default DeviceIcon;
