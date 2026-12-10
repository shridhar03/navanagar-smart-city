export type TowerId = "A" | "B" | "C";
export type UnitStatus = "available" | "reserved" | "sold";

export interface Tower {
  id: TowerId;
  name: string;
  floors: number;
}

export interface Unit {
  code: string;
  tower: TowerId;
  floor: number;
  number: number;
  type: string;
  area: number;
  beds: number;
  baths: number;
  facing: string;
  status: UnitStatus;
  price: number;
}

export const FIRST_RESIDENTIAL_FLOOR = 3;

export const TOWERS: Tower[] = [
  { id: "A", name: "Tower A", floors: 44 },
  { id: "B", name: "Tower B", floors: 48 },
  { id: "C", name: "Tower C", floors: 46 },
];

const PLANS = [
  { area: 1480, baths: 3, beds: 3, facing: "North-east, park view", type: "3 BHK corner" },
  { area: 1050, baths: 2, beds: 2, facing: "North, city view", type: "2 BHK" },
  { area: 1120, baths: 2, beds: 2, facing: "South, sunrise deck", type: "2 BHK" },
  { area: 1520, baths: 3, beds: 3, facing: "South-west, skyline view", type: "3 BHK corner" },
];

const TOWER_PREMIUM: Record<TowerId, number> = { A: 0, B: 400, C: 200 };

function statusFor(tower: TowerId, floor: number, n: number): UnitStatus {
  const seed = (tower.charCodeAt(0) * 131 + floor * 37 + n * 17) % 10;
  if (seed < 6) return "available";
  if (seed < 8) return "reserved";
  return "sold";
}

export function towerById(id: TowerId): Tower {
  return TOWERS.find((t) => t.id === id) ?? TOWERS[0];
}

export function unitsForFloor(tower: TowerId, floor: number): Unit[] {
  return PLANS.map((plan, i) => {
    const number = i + 1;
    const rate = 13800 + 55 * (floor - FIRST_RESIDENTIAL_FLOOR) + TOWER_PREMIUM[tower];
    return {
      ...plan,
      code: `${tower}-${String(floor).padStart(2, "0")}${String(number).padStart(2, "0")}`,
      floor,
      number,
      price: Math.round((plan.area * rate) / 10000) * 10000,
      status: statusFor(tower, floor, number),
      tower,
    };
  });
}

export function availableInTower(tower: TowerId): number {
  const t = towerById(tower);
  let count = 0;
  for (let f = FIRST_RESIDENTIAL_FLOOR; f <= t.floors; f++) {
    for (let n = 1; n <= 4; n++) if (statusFor(tower, f, n) === "available") count++;
  }
  return count;
}

export function formatPrice(value: number): string {
  if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)} Cr`;
  return `₹${(value / 100000).toFixed(1)} L`;
}

export function formatArea(value: number): string {
  return `${value.toLocaleString("en-IN")} sq ft`;
}
