import { getUSDInfo } from '@/api'
import { useQuery } from '@tanstack/react-query'

// 환율은 하루 단위로 바뀌므로 1시간마다만 다시 받는다. 실패해도 마지막 값은 유지된다.
export function useKrwPrice() {
  return useQuery({
    queryKey: ['krwPrice'],
    queryFn: getUSDInfo,
    refetchInterval: 1000 * 60 * 60,
    retry: 2,
  })
}
