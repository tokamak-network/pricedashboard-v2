import { Flex, useMediaQuery } from "@chakra-ui/react";
import SectionTitle from "./components/Title";
import Supply from "./components/Supply";

function TopSection() {
  const [isMobile] = useMediaQuery("(max-width: 920px)");

  return (
    <Flex
      w={isMobile ? "330px" : "450px"}
      borderRadius={"10px"}
      mx={isMobile ? "10px" : ""}
      pb={"20px"}
      bg={"#eceef9"}
      boxShadow={"1px 1px 5px 0px rgba(0, 0, 0, 0.10) inset"}
      flexDir={"column"}
      alignItems={"center"}
      justifyContent={"start"}
    >
      <SectionTitle title={"TON SUPPLY"} />
      <Supply />
    </Flex>
  );
}

export default TopSection;
