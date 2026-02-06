import { Product } from "@/api/products/types";
import { colors } from "@/theme";
import { formatNumber } from "@/utils/helpers";
import { Flex, Image, Text } from "@chakra-ui/react";

type Props = {
  img?: string;
  onClick?: () => void;
  inverted?: boolean;
} & Pick<Product, "title" | "price" | "desc" | "id">;

export const ProductCard = ({
  title,
  img,
  price,
  onClick,
  inverted,
  desc,
}: Props) => {
  return (
    <Flex
      flexDir={inverted ? "row-reverse" : "row"}
      onClick={onClick}
      flex={1}
      w={"100%"}
      maxW={"500px"}
      justify={"center"}
      align={"center"}
      borderBottomWidth={"2px"}
      borderColor={colors.brandPink}
      borderRadius={"md"}
      overflow={"hidden"}
      cursor={"pointer"}
      transition={"all 0.2s ease"}
      _hover={{
        transform: "translateY(-4px)",
      }}
    >
      <Flex w={"50%"} justify={"center"} align={"center"}>
        <Image
          src={img || "/puksilokok_logo.png"}
          aspectRatio={"1/1"}
          objectFit={"cover"}
          width={"100%"}
        />
      </Flex>

      <Flex
        flexDir={"column"}
        w={"50%"}
        h={"100%"}
        justify={"center"}
        px={"10px"}
      >
        <Flex flexDir={"column"} w={"100%"}>
          <Flex flexDir={"column"} w={"100%"}>
            <Text
              fontFamily={"Poppins"}
              fontWeight={"semibold"}
              fontSize={["18px", "24px"]}
              lineClamp={1}
              flex={1}
            >
              {title}
            </Text>
            <Text
              fontSize={["12px", "16px"]}
              lineClamp={4}
              flex={1}
              whiteSpace={"pre-line"}
              color={colors.lightBrown}
            >
              {desc}
            </Text>

            <Text
              fontSize={["24px", "32px"]}
              color={colors.darkPink}
              fontWeight={"bold"}
              lineClamp={1}
            >
              $ {formatNumber(price / 100)}
            </Text>
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  );
};
