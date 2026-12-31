import { useSupplyData } from './useSupplyData'
import { useTONPrice } from './useTONPrice'
import { isNum } from '@/utils/format'

export function useValuation () {
  const { tonPriceUSD } = useTONPrice();
  const { data: supply } = useSupplyData();
  const mul = (amount?: number) =>
    isNum(amount) && isNum(tonPriceUSD) ? amount * tonPriceUSD : undefined

  const valuationContent = [
    {
      content: "Market Cap",
      tooltip: "Market Cap = Circulating Supply * Price Per TON. The price is real-time, while the circulating supply is as of the date shown below.",
      value: mul(supply?.circulating),
      type: 'usd',
    },
    {
      content: "Fully Diluted Valuation",
      tooltip: "Fully Diluted Valuation = Total Supply * Price per TON. The price is real-time, while the total supply is as of the date shown below.",
      value: mul(supply?.total),
      type: 'usd',
    },
  ]
  return { valuationContent, supplyUpdatedAt: supply?.updatedAt };
}
