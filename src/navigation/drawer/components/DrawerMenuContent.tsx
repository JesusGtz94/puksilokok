import { useGetCategories } from "@/api/categories/queries";
import { colors } from "@/theme";
import { Collapsible, Drawer, Flex, Spinner, Text } from "@chakra-ui/react";
import { LuChevronRight } from "react-icons/lu";
import { useNavigate, useParams } from "react-router";

export const DrawerMenuContent = () => {
  const { categoryName } = useParams();
  const { data, isLoading } = useGetCategories();
  const navigate = useNavigate();

  return (
    <Flex mt={"64px"}>
      <Flex flexDir={"column"} w={"100%"}>
        <Flex mb={"24px"} display={"none"}>
          <Drawer.Trigger asChild>
            <Flex
              gap={"2"}
              color={colors.darkPink}
              alignItems={"center"}
              userSelect={"none"}
              cursor={"pointer"}
              _hover={{ textDecoration: "underline" }}
              fontSize={"18px"}
              fontFamily={"Montserrat"}
              fontWeight={"semibold"}
              onClick={() => navigate("/how-to-buy")}
            >
              <LuChevronRight size={20} />
              <Text>¿Cómo realizo mi pedido?</Text>
            </Flex>
          </Drawer.Trigger>
        </Flex>
        {isLoading ? (
          <Spinner />
        ) : (
          <Collapsible.Root defaultOpen>
            <Collapsible.Trigger
              display="flex"
              gap="2"
              alignItems="center"
              cursor={"pointer"}
              mb={"8px"}
            >
              <Collapsible.Indicator
                transition="transform 0.2s"
                _open={{ transform: "rotate(90deg)" }}
                color={colors.darkPink}
              >
                <LuChevronRight size={20} />
              </Collapsible.Indicator>
              <Text
                fontSize={"18px"}
                color={colors.darkPink}
                fontFamily={"Montserrat"}
                fontWeight={"semibold"}
              >
                Categorías
              </Text>
            </Collapsible.Trigger>
            <Collapsible.Content pl={"16px"}>
              {data?.categories.map((category) => {
                const activeRoute = category.nameLower === categoryName;
                return (
                  <Drawer.Trigger asChild key={category.id}>
                    <Text
                      textAlign={"center"}
                      fontFamily={"Poppins"}
                      color={activeRoute ? "white" : colors.darkPink}
                      bg={activeRoute ? colors.darkPink : undefined}
                      borderRadius={"xl"}
                      fontWeight={activeRoute ? "bold" : "semibold"}
                      py={"8px"}
                      borderBottomWidth={1}
                      fontSize={"16px"}
                      borderColor={colors.creamMedium}
                      cursor={activeRoute ? "default" : "pointer"}
                      _hover={
                        activeRoute
                          ? undefined
                          : { bgColor: colors.creamMedium, color: colors.pink }
                      }
                      userSelect={"none"}
                      transition="all 0.2s ease"
                      onClick={() => navigate("/" + category.nameLower)}
                    >
                      {category.name}
                    </Text>
                  </Drawer.Trigger>
                );
              })}
            </Collapsible.Content>
          </Collapsible.Root>
        )}
      </Flex>
    </Flex>
  );
};

9982348648;
