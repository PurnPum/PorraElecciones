import type { CompetitionStatus, Prediction } from "./api";
import { emptySeats, TOTAL_SEATS } from "./seats";

const parties = [
  {
    id: "es-psoe",
    name: "Partido Socialista Obrero Español",
    shortName: "PSOE",
    colour: "#EF1C27",
    position: -50,
  },
  {
    id: "es-pp",
    name: "Partido Popular",
    shortName: "PP",
    colour: "#1D84CE",
    position: 50,
  },
  {
    id: "es-vox",
    name: "VOX",
    shortName: "VOX",
    colour: "#63BE21",
    position: 100,
  },
  {
    id: "es-frente-amplio",
    name: "Frente Amplio",
    shortName: "Frente Amplio",
    colour: "#EF4B91",
    position: -75,
  },
  {
    id: "es-bildu",
    name: "Euskal Herria Bildu",
    shortName: "EH Bildu",
    colour: "#B5CF18",
    position: -75,
  },
  {
    id: "es-pnv",
    name: "Euzko Alderdi Jeltzalea-Partido Nacionalista Vasco",
    shortName: "PNV",
    colour: "#4AAE4A",
    position: 25,
  },
  {
    id: "es-erc",
    name: "Esquerra Republicana de Catalunya",
    shortName: "ERC",
    colour: "#FFB232",
    position: -50,
  },
  {
    id: "es-junts",
    name: "Junts per Catalunya",
    shortName: "Junts",
    colour: "#00C7AE",
    position: 50,
  },
  {
    id: "es-podemos",
    name: "Podemos",
    shortName: "Podemos",
    colour: "#5A205A",
    position: -75,
  },
  {
    id: "es-bng",
    name: "Bloque Nacionalista Galego",
    shortName: "BNG",
    colour: "#ADCFEF",
    position: -75,
  },
  {
    id: "es-cc",
    name: "Coalición Canaria",
    shortName: "CCA",
    colour: "#FFD700",
    position: 25,
  },
  {
    id: "es-upn",
    name: "Unión del Pueblo Navarro",
    shortName: "UPN",
    colour: "#00599B",
    position: 50,
  },
  {
    id: "es-adelante-andalucia",
    name: "Adelante Andalucía",
    shortName: "Adelante Andalucía",
    colour: "#087F5B",
    position: -75,
  },
  {
    id: "es-compromis",
    name: "Compromís: Front Valencia",
    shortName: "Compromís: Front Valencia",
    colour: "#EC8953",
    position: -50,
  },
  {
    id: "es-salf",
    name: "Se Acabó la Fiesta",
    shortName: "SALF",
    colour: "#475569",
    position: 100,
  },
] as const;

const seatWeights = {
  "es-psoe": 100,
  "es-pp": 125,
  "es-vox": 40,
  "es-frente-amplio": 20,
  "es-bildu": 8,
  "es-pnv": 7,
  "es-erc": 8,
  "es-junts": 7,
  "es-podemos": 5,
  "es-bng": 3,
  "es-cc": 2,
  "es-upn": 2,
  "es-adelante-andalucia": 2,
  "es-compromis": 2,
  "es-salf": 8,
} satisfies Record<(typeof parties)[number]["id"], number>;

const aliases = [
  "Don Quijote",
  "Sancho Panza",
  "Dulcinea del Toboso",
  "Lazarillo de Tormes",
  "La Celestina",
  "Segismundo",
  "Inés de Ulloa",
  "Don Juan Tenorio",
];

function randomSeats() {
  const seats = emptySeats(parties);
  let totalWeight = 0;
  const thresholds = parties.map(({ id }) => {
    totalWeight += seatWeights[id];
    return { id, threshold: totalWeight };
  });

  for (let seat = 0; seat < TOTAL_SEATS; seat += 1) {
    const draw = Math.random() * totalWeight;
    for (const { id, threshold } of thresholds) {
      if (draw >= threshold) continue;
      seats[id] += 1;
      break;
    }
  }

  return seats;
}

export const demoStatus: CompetitionStatus = {
  phase: "closed",
  deadline: "2000-01-01T12:00:00.000Z",
  serverTime: "2000-01-02T12:00:00.000Z",
  parties: [...parties],
};

export const demoPredictions: Prediction[] = aliases.map((alias, index) => ({
  id: `demo-${index + 1}`,
  alias,
  seats: randomSeats(),
}));
