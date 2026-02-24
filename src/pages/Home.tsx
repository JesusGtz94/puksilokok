import { useGetCategoryByName } from "@/api/categories/queries";
import { ProductCard } from "@/components";
import { useGetProducts } from "@/hooks/useGetProducts";
import { useOnVisible } from "@/hooks/useOnVisible";
import { colors } from "@/theme";
import { Box, Center, Container, Flex, Spinner, Text } from "@chakra-ui/react";
import { useNavigate, useParams } from "react-router";

export const Home = () => {
  const { categoryName } = useParams();
  const { data: category, isLoading: loadingCategory } =
    useGetCategoryByName(categoryName);

  const {
    data,
    isLoading: loadingProducts,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useGetProducts({ categoryId: category?.id, itemsPerPage: 13 });

  const isLoading = loadingCategory || loadingProducts;

  const navigate = useNavigate();
  const ref = useOnVisible(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  });

  if (isLoading)
    return (
      <Center h={"50%"}>
        <Spinner w={"120px"} h={"120px"} color={colors.brandPink} />
      </Center>
    );

  return (
    <Box>
      <Container mb={"16px"} minH={"70dvh"}>
        <Text
          textAlign={"center"}
          fontFamily={"Story Script"}
          color={colors.darkPink}
          fontSize={["45px", "70px"]}
          mt={"18px"}
          mb={"36px"}
          borderColor={colors.brandPink}
          borderBottomWidth={"1px"}
        >
          {category?.name || "Velas Artesanales"}
        </Text>

        {data && (
          <Flex
            gap={["16px", "24px"]}
            flexDir={"column"}
            justifySelf={"center"}
          >
            {data?.map((product, i) => (
              <ProductCard
                id={product.id}
                desc={product.desc}
                img={product.images && product.images[0]}
                title={product.title}
                price={product.price}
                key={product.id}
                inverted={i % 2 !== 0}
                onClick={() => navigate("/product/" + product.id)}
              />
            ))}
          </Flex>
        )}
        {data?.length === 0 && (
          <Text fontWeight={"bold"} pt={16} textAlign={"center"}>
            No hay productos que mostrar.
          </Text>
        )}
      </Container>
      {(isLoading || isFetchingNextPage) && (
        <Center>
          <Spinner size={"xl"} />
        </Center>
      )}
      <Box ref={ref} />
    </Box>
  );
};
