import { canadianProvinces, type ProvinceCode } from "@/content/canada";
import { stateName, usStates, type StateCode } from "@/content/us-states";

export type RegionCode = StateCode | ProvinceCode;

const provinceNameByCode = new Map(canadianProvinces.map((province) => [province.code, province.name]));
const provinceCodes = new Set<string>(canadianProvinces.map((province) => province.code));
const stateCodes = new Set<string>(usStates.map((state) => state.code));

export function isProvinceCode(code: string): code is ProvinceCode {
  return provinceCodes.has(code);
}

export function isStateCode(code: string): code is StateCode {
  return stateCodes.has(code);
}

export function regionName(code: string) {
  if (isProvinceCode(code)) return provinceNameByCode.get(code) ?? code;
  return stateName(code);
}

export function regionKind(code: string): "state" | "province" | null {
  if (isStateCode(code)) return "state";
  if (isProvinceCode(code)) return "province";
  return null;
}
