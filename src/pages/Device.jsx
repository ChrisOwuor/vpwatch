import React from "react";
import { useParams } from "react-router-dom";

const Device = () => {
  const { id } = useParams();

  return (
    <div>
      <h1>Device Details</h1>
      <p>Device ID: {id}</p>
    </div>
  );
};

export default Device;
