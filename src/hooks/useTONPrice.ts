import { getTONPrice } from '@/api'
import { useQuery } from '@tanstack/react-query'
import { useKrwPrice } from './useKrwPrice'

const BASE_INTERVAL = 30 * 1000
const MAX_INTERVAL = 5 * 60 * 1000

// 업비트는 환율과 별개로 요청한다(환율이 실패해도 KRW 가격은 나온다).
// 갱신은 30초 간격, 실패가 이어지면 간격을 2배씩 늘려 최대 5분까지. 데이터는 마지막 값을 유지한다.
export function useTONPrice() {
  const { data: krwPrice } = useKrwPrice()
  const { data } = useQuery({
    queryKey: ['tonPrice'],
    queryFn: getTONPrice,
    retry: false,
    refetchInterval: (query) =>
      Math.min(BASE_INTERVAL * 2 ** query.state.fetchFailureCount, MAX_INTERVAL),
  })

  const tonPriceKRW = data?.tradePrice
  const openingPrice = data?.openingPrice
  const closingPrice = data?.tradePrice
  const usd = (krw?: number) =>
    krw !== undefined && krwPrice !== undefined ? krw * krwPrice : undefined

  return {
    krwPrice,
    tonPriceKRW,
    tonPriceUSD: usd(tonPriceKRW),
    openingPrice,
    openingPriceUSD: usd(openingPrice),
    closingPrice,
    closingPriceUSD: usd(closingPrice),
  }
}
