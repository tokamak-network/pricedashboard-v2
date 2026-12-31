# Tokamak Price Dashboard

TON 가격·공급량을 보여주는 정적 사이트입니다 (Next.js 14, `output: 'export'`). 서버 기능 없이 브라우저가 공개 API를 직접 읽습니다.

## 개발

```bash
npm ci
npm run dev      # http://localhost:3000
```

## 빌드와 Cloudflare Pages 배포 설정

| 항목 | 값 |
| --- | --- |
| 빌드 명령 | `npm run build` |
| 출력 폴더 | `out` |
| Node 버전 | 18.17 이상 (20 권장) |

빌드하면 `out/` 폴더에 순수 정적 파일이 생성되며, 그대로 Cloudflare Pages(또는 아무 정적 호스팅)에 올릴 수 있습니다. 환경 변수나 비밀값은 필요 없습니다.

로컬에서 결과물 확인: `npx serve out`

## 데이터 출처 (모두 브라우저에서 직접 요청, CORS 허용)

- TON 가격(KRW), 24시간 시가·종가: 업비트 `https://api.upbit.com/v1/ticker?markets=KRW-TOKAMAK` (30초 간격 갱신, 실패 시 간격을 늘리고 마지막 값 유지)
- 환율(KRW→USD): `https://api.frankfurter.dev/v1/latest?base=KRW&symbols=USD` (1시간 간격)
- 총공급량·유통량·기준일: `https://tokamak-network.github.io/TON-total-supply/api/v1/supply.json`
  - 시가총액 = `supply.circulating` × 가격, FDV = `supply.total` × 가격
  - 화면의 "Supply data as of"는 파일의 `updated_at` 값입니다.

값을 받지 못하면 0 / NaN 대신 `-`로 표시합니다.
