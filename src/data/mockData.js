export const stations = [
  { id: 1, name: "Refinery Plant", location: "Kwale - Zone A" },
  { id: 2, name: "Packaging Unit", location: "Kwale - Zone B" },
  { id: 3, name: "Quality Control Lab", location: "Kwale - Zone C" },
];

export const machines = {
  1: [
    {
      id: 101,
      name: "Oil Expeller 1",
      type: "expeller",
      status: "online",
      power_kw: 120,
    },
    {
      id: 102,
      name: "Coconut Dryer",
      type: "dryer",
      status: "online",
      power_kw: 80,
    },
    {
      id: 103,
      name: "Refining Boiler",
      type: "boiler",
      status: "offline",
      power_kw: 200,
    },
  ],
  2: [
    {
      id: 201,
      name: "Filling Machine",
      type: "filler",
      status: "online",
      power_kw: 60,
    },
    {
      id: 202,
      name: "Labeling Machine",
      type: "labeler",
      status: "online",
      power_kw: 20,
    },
  ],
  3: [
    {
      id: 301,
      name: "Viscosity Tester",
      type: "tester",
      status: "online",
      power_kw: 10,
    },
    {
      id: 302,
      name: "Moisture Analyzer",
      type: "analyzer",
      status: "online",
      power_kw: 8,
    },
    {
      id: 303,
      name: "Lab Centrifuge",
      type: "centrifuge",
      status: "offline",
      power_kw: 15,
    },
  ],
};
