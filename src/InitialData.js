function generateOrderedDates(count) {
  const now = new Date();
  const currentYear = now.getFullYear();
  const dates = [];
  let latestDate = new Date();

  for (let i = 0; i < count; i++) {
    const daysBack = Math.floor(Math.random() * 5) + 1;
    latestDate.setDate(latestDate.getDate() - daysBack);
    const month = String(latestDate.getMonth() + 1).padStart(2, "0");
    const day = String(latestDate.getDate()).padStart(2, "0");
    const time = generateRandomTime();

    dates.push(`${currentYear}-${month}-${day}T${time}`);
  }

  return dates;
}

function generateRandomTime() {
  const hours = String(Math.floor(Math.random() * 24)).padStart(2, "0");
  const minutes = String(Math.floor(Math.random() * 60)).padStart(2, "0");
  return `${hours}:${minutes}`;
}

const transferDates = generateOrderedDates(20);

export const initialTransfers = [
  {
    id: "1",
    name: "Tef A Gladys Sujey Carrera Gutierre",
    amount: 1250,
    date: transferDates[19],
    deposit: false,
    t_number: 810452,
  },
  {
    id: "2",
    name: "Tef A Danitza Arlen Carrillo R",
    amount: 15000,
    date: transferDates[18],
    deposit: true,
    t_number: 623550,
  },
  {
    id: "3",
    name: "Transferencia De Carrillo Rubilar D",
    amount: 15000,
    date: transferDates[17],
    deposit: true,
    t_number: 810452,
  },
  {
    id: "4",
    name: "Compra Nacional Zambuka Mark CL",
    amount: 1300,
    date: transferDates[16],
    deposit: false,
    t_number: 810452,
  },
  {
    id: "5",
    name: "Tef A Alejandro Guillermo Arevalo C",
    amount: 500,
    date: transferDates[15],
    deposit: false,
    t_number: 430450,
  },
  {
    id: "6",
    name: "Compra Web Merpago Whooshclsp Cl",
    amount: 3400,
    date: transferDates[14],
    deposit: false,
    t_number: 351004,
  },
  {
    id: "7",
    name: "Compra Nacional Haulmer Prov CL",
    amount: 1400,
    date: transferDates[13],
    deposit: false,
    t_number: 810452,
  },
  {
    id: "8",
    name: "Compra Nacional Mercadopago CL",
    amount: 3300,
    date: transferDates[12],
    deposit: false,
    t_number: 810452,
  },
  {
    id: "9",
    name: "Tef De Alejandro Ordoner Arevalo Sa",
    amount: 30000,
    date: transferDates[11],
    deposit: true,
    t_number: 810452,
  },
  {
    id: "10",
    name: "Compra Nacional Merpago Dani CL",
    amount: 5020,
    date: transferDates[10],
    deposit: false,
    t_number: 810452,
  },
  {
    id: "11",
    name: "Compra Nacional Provisiones CL",
    amount: 2700,
    date: transferDates[9],
    deposit: false,
    t_number: 810452,
  },
  {
    id: "12",
    name: "Compra Nacional Tuu Lunapimi CL",
    amount: 1000,
    date: transferDates[8],
    deposit: false,
    t_number: 810452,
  },
  {
    id: "13",
    name: "Giro Redbanc 2025-05-06",
    amount: 10000,
    date: transferDates[7],
    deposit: false,
    t_number: 810452,
  },
  {
    id: "14",
    name: "Tef A Alejandro Ordoner Arevalo S",
    amount: 210000,
    date: transferDates[6],
    deposit: true,
    t_number: 816120,
  },
  {
    id: "15",
    name: "Compra Nacional Supermercado CL",
    amount: 2560,
    date: transferDates[5],
    deposit: false,
    t_number: 810452,
  },
  {
    id: "16",
    name: "Compra Nacional Supermercado CL",
    amount: 5900,
    date: transferDates[4],
    deposit: false,
    t_number: 810452,
  },
  {
    id: "17",
    name: "Tef A Maria Bernarda Carrasco Areva",
    amount: 1700,
    date: transferDates[3],
    deposit: false,
    t_number: 810452,
  },
  {
    id: "18",
    name: "Compra Nacional Unimarc Alem CL",
    amount: 14190,
    date: transferDates[2],
    deposit: false,
    t_number: 810452,
  },
  {
    id: "19",
    name: "Transferencia De Carrillo R",
    amount: 40000,
    date: transferDates[1],
    deposit: true,
    t_number: 623550,
  },
  {
    id: "20",
    name: "Compra Nacional Zambuka Mark CL",
    amount: 2800,
    date: transferDates[0],
    deposit: false,
    t_number: 810452,
  },
];

export const initialUser = {
  name: "Daniel Alejandro Fuentes Araya",
  rut: 208456931,
  balance: 55810,
};
