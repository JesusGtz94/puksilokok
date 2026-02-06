import { colors } from "@/theme";
import { Box, Container, Flex, Text } from "@chakra-ui/react";

export const HowToBuy = () => {
  return (
    <Box>
      <Container mb={"16px"}>
        <Text
          textAlign={"center"}
          fontFamily={"Story Script"}
          color={colors.darkPink}
          fontSize={["35px", "60px"]}
          mt={"18px"}
          mb={"36px"}
          borderColor={colors.brandPink}
          borderBottomWidth={"1px"}
        >
          {"¿Cómo realizo mi pedido?"}
        </Text>
        <Flex maxW={"800px"} mx={"auto"} flexDir={"column"} gap={"8px"}>
          <Text>1. Elige tus productos</Text>
          <Text>2. Agrega al carrito</Text>
          <Text>3. Realiza el pago</Text>
          <Text>4. Recibe tu pedido</Text>
        </Flex>
      </Container>
    </Box>
  );
};
