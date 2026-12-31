// 모든 데이터는 브라우저에서 CORS를 허용하는 공개 주소에서 직접 읽는다. 키/프록시 없음.
const UPBIT_TICKER = "https://api.upbit.com/v1/ticker?markets=KRW-TOKAMAK";
const FX_URL = "https://api.frankfurter.dev/v1/latest?base=KRW&symbols=USD";
export const SUPPLY_URL =
  "https://tokamak-network.github.io/TON-total-supply/api/v1/supply.json";

async function getJson(url: string) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

function toNumber(v: unknown): number | undefined {
  const n = typeof v === "string" ? parseFloat(v) : (v as number);
  return typeof n === "number" && Number.isFinite(n) ? n : undefined;
}

export type UpbitTicker = {
  tradePrice?: number;
  openingPrice?: number;
};

// 업비트 요청은 이 한 곳에서만 보낸다(현재가·시가를 한 번에).
export async function getTONPrice(): Promise<UpbitTicker> {
  const data = await getJson(UPBIT_TICKER);
  const t = data?.[0];
  if (!t) throw new Error("upbit: empty response");
  return {
    tradePrice: toNumber(t.trade_price),
    openingPrice: toNumber(t.opening_price),
  };
}

// 1 KRW 가 몇 USD 인지
export async function getUSDInfo(): Promise<number> {
  const data = await getJson(FX_URL);
  const rate = toNumber(data?.rates?.USD);
  if (rate === undefined) throw new Error("fx: no USD rate");
  return rate;
}

export type SupplyData = {
  updatedAt?: string;
  total?: number;
  circulating?: number;
  circulatingUpbit?: number;
};

export async function getSupplyData(): Promise<SupplyData> {
  const data = await getJson(SUPPLY_URL);
  const s = data?.supply ?? {};
  return {
    updatedAt: typeof data?.updated_at === "string" ? data.updated_at : undefined,
    total: toNumber(s.total?.result),
    circulating: toNumber(s.circulating?.result),
    circulatingUpbit: toNumber(s["circulating-upbit"]?.result),
  };
}
