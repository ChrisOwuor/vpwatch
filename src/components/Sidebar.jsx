import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, ChevronRight, Server, X } from "lucide-react";
import { stations } from "../data/mockData";

const Sidebar = ({ isOpen, setIsOpen }) => {
  const [isStationsOpen, setIsStationsOpen] = useState(true);
  const location = useLocation();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-full bg-gray-900 text-white w-64 transform transition-transform duration-300 ease-in-out z-30 lg:translate-x-0 lg:static lg:z-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-4 border-b border-gray-700 flex justify-between items-center">
          <Link
            to="/"
            className="text-xl font-bold hover:text-gray-300 transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Dashboard
          </Link>
          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden text-gray-400 hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="p-4">
          <div>
            <button
              onClick={() => setIsStationsOpen(!isStationsOpen)}
              className="flex items-center justify-between w-full p-2 text-left hover:bg-gray-800 rounded transition-colors"
            >
              <span className="flex items-center">
                <Server className="w-5 h-5 mr-3" />
                Stations
              </span>
              {isStationsOpen ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>

            {isStationsOpen && (
              <div className="ml-8 mt-2 space-y-1">
                {stations.map((station) => (
                  <Link
                    key={station.id}
                    to={`/station/${station.id}`}
                    className={`block p-2 text-sm hover:text-white hover:bg-gray-800 rounded transition-colors ${
                      location.pathname.includes(`/station/${station.id}`)
                        ? "text-white bg-gray-800"
                        : "text-gray-300"
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {station.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>
      </div>
    </>
  );
};

export default Sidebar;
