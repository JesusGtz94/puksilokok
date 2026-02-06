import { ImageCarousel, WhatsAppContactButton } from "@/components/molecules";
import { useGetProduct } from "@/hooks/useGetProduct";
import { useUser } from "@/hooks/useUser";
import { colors } from "@/theme";
import {
  Box,
  Card,
  Center,
  Container,
  Flex,
  Spinner,
  Text,
} from "@chakra-ui/react";
import { useNavigate, useParams } from "react-router";
import { TbPencil } from "react-icons/tb";
import { formatNumber } from "@/utils/helpers";

export const ProductDetails = () => {
  const { id } = useParams();
  const { user } = useUser();
  const navigate = useNavigate();
  const { data: product, isLoading } = useGetProduct(id);

  const message = "¡Hola! Me interesa este producto:\n" + window.location.href;

  return (
    <Container pt={4}>
      {isLoading && (
        <Center>
          <Spinner size={"xl"} />
        </Center>
      )}

      {product && (
        <Flex
          gap={4}
          flexDir={["column", "column", "column", "row"]}
          alignItems={["center", "center", "center", "flex-start"]}
        >
          <Flex width={["100%", "80%", "70%", "50%"]} position={"relative"}>
            <ImageCarousel images={product.images || []} />
            {user && (
              <Flex
                position={"absolute"}
                top={-2}
                left={-2}
                zIndex={9999}
                transform={"scaleX(-1)"}
                color={"white"}
                cursor={"pointer"}
                _hover={{
                  color: colors.darkPink,
                  bg: colors.creamMedium,
                }}
                p={"8px"}
                borderRadius={"full"}
                bg={colors.darkPink}
                transition={"all 0.2s ease-in-out"}
                onClick={() => navigate("/product-form/" + product.id)}
              >
                <TbPencil size={32} />
              </Flex>
            )}
          </Flex>
          <Flex
            width={["100%", "85%", "75%", "55%"]}
            justify={"flex-start"}
            flexDir={"column"}
            py={8}
            pt={[0, 0, 0, 8]}
          >
            <Flex
              flexDir={["column", "column", "column", "column", "row"]}
              justify={"space-between"}
              align={"flex-start"}
              gap={"4px"}
            >
              <Flex flexDir={"column"}>
                <Text
                  textAlign={"left"}
                  fontSize={["28px", "48px"]}
                  fontFamily={"Montserrat"}
                  lineHeight={1.2}
                  lineClamp={2}
                >
                  {product.title}
                </Text>
                <Text color={"gray.500"} fontSize={"16px"}>
                  Multiples Colores Disponibles
                </Text>
              </Flex>

              <Text
                fontSize={["32px", "48px"]}
                fontWeight={"bold"}
                color={colors.darkPink}
                display={["flex", "flex", "flex", "flex", "none"]}
                lineClamp={1}
              >
                $ {formatNumber(product.price / 100)}
              </Text>

              <Flex
                display={["none", "none", "none", "none", "flex"]}
                width={"280px"}
                justify={"flex-end"}
              >
                <WhatsAppContactButton
                  xl
                  label="Haz tu pedido!"
                  message={message}
                />
              </Flex>
            </Flex>

            <Flex
              justifyContent={["center", "center", "center", "flex-start"]}
              width={"100%"}
              mt={"8px"}
            >
              <Text
                fontSize={["32px", "48px"]}
                fontWeight={"bold"}
                color={colors.darkPink}
                display={["none", "none", "none", "none", "flex"]}
              >
                $ {formatNumber(product.price / 100)}
              </Text>
              <Box display={["flex", "flex", "flex", "flex", "none"]}>
                <WhatsAppContactButton
                  xl
                  label="Haz tu pedido!"
                  message={message}
                />
              </Box>
            </Flex>
            {product?.desc && (
              <Flex flexDir={"column"} mt={"16px"}>
                <Text fontSize={"18px"} fontWeight={"semibold"} mb={"8px"}>
                  Detalles
                </Text>
                <Card.Root
                  color={colors.brown}
                  bg={colors.creamMedium}
                  borderWidth={0}
                  whiteSpace={"pre-line"}
                >
                  <Card.Body fontSize={"16px"} p={"16px"}>
                    {product.desc}
                  </Card.Body>
                </Card.Root>
              </Flex>
            )}
          </Flex>
        </Flex>
      )}
    </Container>
  );
};
