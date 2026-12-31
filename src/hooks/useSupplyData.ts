import { getSupplyData } from '@/api'
import { useQuery } from '@tanstack/react-query'

// 공급량 파일은 10분 캐시이므로 10분마다 확인한다.
export function useSupplyData() {
  return useQuery({
    queryKey: ['supplyData'],
    queryFn: getSupplyData,
    refetchInterval: 1000 * 60 * 10,
    retry: 2,
  })
}
