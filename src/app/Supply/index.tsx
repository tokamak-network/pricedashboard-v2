import { Flex } from "@chakra-ui/layout";
import { useMediaQuery } from "@chakra-ui/react";
import TopSection from "./TopSection";

export default function Supply () {
  const [isMobile] = useMediaQuery("(max-width: 920px)");

  return (
    <Flex
      flexDir={'column'}
      w={isMobile ? '100%' : '920px'}
      justifyContent={'center'}
      alignItems={'center'}
      mb={isMobile ? '40px' : ''}
    >
      <TopSection />
    </Flex>
  )
}
