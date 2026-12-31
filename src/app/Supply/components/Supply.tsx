import { Flex, Link, useMediaQuery } from "@chakra-ui/react";
import SupplyTopContent from './TopContent';
import { useSupplyData } from '../../../hooks/useSupplyData';
import { fmtDate } from '../../../utils/format';

function Supply () {
  const { data } = useSupplyData();
  const supplyContent = [
    {
      content: "Total Supply",
      tooltip: "Total supply = 50,000,000 TON + block seigniorage - burned TON - unminted (reduced) seigniorage. The number shown is a snapshot as of the date below.",
      value: data?.total,
      link: "https://etherscan.io/address/0x0b55a0f463b6defb81c6063973763951712d0e5f#readProxyContract#F64",
      span: '†',
    },
    {
      content: "Circulating Supply",
      tooltip: "Circulating Supply = Total Supply - Staked TON - Locked TON. This is the figure CoinGecko reads.",
      tooltip2: "The amount of circulating TON in the market",
      value: data?.circulating,
    },
    {
      content: "Circulating Supply (Upbit Standard)",
      tooltip: "Upbit's convention: staked TON is counted as circulating, so only locked TON is excluded.",
      tooltip2: "The circulating supply, calculated by following Upbit’s criteria, factors in staked WTON, considering it available rather than locked.",
      value: data?.circulatingUpbit,
    },
  ];
  const [isMobile] = useMediaQuery("(max-width: 920px)");
  
  return (
    <Flex
      flexDir={'column'}
      h={isMobile ? '220px' : '230px'}
      justifyContent={'space-between'}
      // w={isMobile ? '330px' : ''}
    >
      <Flex flexDir={'column'}>
        {
          supplyContent.map((content: any, index: number) => {
            return (
              <SupplyTopContent {...content} mb={'30px'} key={index}/>
            )
          })
        }
        <Flex 
          fontSize={'10px'}
          justifyContent={isMobile ? 'center' : ''}
          ml={isMobile ? '' : '15px'}
        >
          <Link 
            outline={'#007AFF'}
            rel="noopener noreferrer" 
            target="_blank"
            href={'https://docs.google.com/spreadsheets/d/1-4dT3nS4q7RwLgGI6rQ7M1hPx9XHI-Ryw1rkBCvTdcs/edit#gid=681869004'}
            color={'#007AFF'}
            fontWeight={600}
          >
            Raw data
          </Link>
          <Flex ml={'3px'}>
            summarizing the history of the TON token
          </Flex>
        </Flex>
        <Flex
          fontSize={'12px'}
          fontWeight={300}
          mt={'10px'}
          justifyContent={isMobile ? 'center' : ''}
          ml={isMobile ? '' : '15px'}
        >
          Supply data as of {fmtDate(data?.updatedAt)}
        </Flex>
      </Flex>
    </Flex>
  )
}

export default Supply