import { Flex, Text, useMediaQuery } from "@chakra-ui/react"
import Image from "next/image";
import TON_LOGO from '@/assets/ton-logo.svg'
import '@fontsource/poppins';
import { useValuation } from "@/hooks/useValuation";
import SupplyTopContent from "../Supply/components/TopContent";
import { fmt, fmtDate } from "@/utils/format";

function TopContent (props: {
  krw?: number,
  usd?: number
}) {
  const { krw, usd } = props
  const type = 'ton'
  const [isMobile] = useMediaQuery("(max-width: 920px)");
  const { valuationContent, supplyUpdatedAt } = useValuation();

  return (
    <Flex
      flexDir={'column'}
      w={isMobile ? '100%' :'450px'}
      h={'196px'}
      mb={'18px'}
      justifyContent={'space-between'}
      alignItems={'center'}
      fontSize={isMobile ? '20px' : '24px'}
      fontWeight={600}
      color={'#333'}
      bg={'#eceef9'}
      boxShadow={'1px 1px 5px 0px rgba(0, 0, 0, 0.10) inset'}
      borderRadius={'10px'}
    >
      <Flex
        w={isMobile ? '100%' :'450px'}
        justifyContent={'space-between'}
        alignItems={'center'}
        flexDir={'row'}
        mt={'25px'}
      >
        <Flex 
          flexDir={'row'} 
          h={isMobile ? '54px' : '72px'} 
          alignItems={'center'} 
          ml={isMobile ? '15px' :'27px'}
        >
          <Flex
            borderRadius={'225px'}
            bgColor={'#fff'}
            w={isMobile ? '50px' : '72px'}
            h={isMobile ? '50px' : '72px'}
            justifyContent={'center'}
            alignItems={'center'}
            border={type === 'ton' ? '0.5px solid #DCDCDC' : '2px solid #DCDCDC'}
          >
            <Image 
              src={TON_LOGO} 
              alt={""} 
              width={isMobile ? 
                type === 'ton' ? 50 : 35 : 
                type === 'ton' ? 72 : 50
              } 
            />
          </Flex>
          <Flex ml={isMobile ? '8px' : '18px'} fontFamily={'Poppins, sans-serif'}>
            TON Price
          </Flex>
        </Flex>
        <Flex flexDir={'column'} alignItems={'end'} mr={'27px'}>
          <Flex>
            {fmt(usd, 4) === '-' ? '-' : `$${fmt(usd, 4)} USD`}
          </Flex>
          <Flex
            fontSize={isMobile? '16px' : '18px'}
            fontWeight={300}
            mt={'6px'}
          >
            {fmt(krw, 0) === '-' ? '-' : `(${fmt(krw, 0)} KRW)`}
          </Flex>
        </Flex>
      </Flex>
      <Flex flexDir={'column'} mb={'16px'}>
        {
          valuationContent.map((content: any, index: number) => {
            return (
              <Flex mt={'10px'} flexDir={'column'} key={index}>
                <SupplyTopContent {...content} mb={'8px'} />
              </Flex>
            )
          })
        }
        <Flex fontSize={'11px'} fontWeight={300} px={'15px'} mt={'4px'}>
          Supply data as of {fmtDate(supplyUpdatedAt)}
        </Flex>

      </Flex>
    </Flex>
  )
}

export default TopContent