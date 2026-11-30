/** Editá acá. USD. */
window.TRIP = {
  for: "Martu",
  from: "Nahue",
  currency: "USD",
  budgetPerPerson: 1000,
  people: 2,
  flights: {
    outbound: { date: "2027-03-06", from: "EZE", to: "SDQ", depart: "05:35", arrive: "12:43", costPerPerson: 533 },
    inbound: { date: "2027-03-12", from: "SDQ", to: "EZE", depart: "19:23", arrive: "04:35", arriveNextDay: true },
  },
  expenses: [
    { id: "vuelos", label: "Vuelos", amount: 1066, status: "pagado" },
    { id: "airbnb", label: "Airbnb", amount: 300, status: "estimado" },
    { id: "auto", label: "Auto", amount: 100, status: "estimado" },
    { id: "nafta", label: "Nafta", amount: 50, status: "estimado" },
    { id: "comida", label: "Comida", amount: 220, status: "estimado" },
    { id: "tours", label: "Tours", amount: 120, status: "estimado" },
    { id: "extras", label: "Extras", amount: 70, status: "estimado" },
  ],
  pending: ["Airbnb", "Auto", "Ballenas"],
  preTrip: ["Pasaportes", "Airbnb", "Auto", "Seguro", "USD + banco", "eSIM", "Boarding", "Check-in"],
  packing: ["Pasaportes", "Plata", "Traje baño", "Ropa liviana", "Ojotas", "Protector", "Repelente", "Power bank", "Adaptador"],
  days: [
    { date: "2027-03-06", title: "Aterrizaje", note: "SDQ → Samaná", img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80" },
    { date: "2027-03-07", title: "Sal", note: "Playa Rincón", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80" },
    { date: "2027-03-08", title: "Cascada", note: "El Limón", img: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=80" },
    { date: "2027-03-09", title: "Ballenas", note: "o Cayo Levantado", img: "https://images.unsplash.com/photo-1568430462989-44163eb1752f?auto=format&fit=crop&w=1200&q=80" },
    { date: "2027-03-10", title: "Libre", note: "Lo que pinte", img: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80" },
    { date: "2027-03-11", title: "Último sol", note: "Playa + valija", img: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&w=1200&q=80" },
    { date: "2027-03-12", title: "Chau", note: "SDQ 19:23", img: "https://images.unsplash.com/photo-1529074963764-98f45c47344b?auto=format&fit=crop&w=1200&q=80" },
  ],
};
