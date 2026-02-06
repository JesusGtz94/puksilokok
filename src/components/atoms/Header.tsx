import { useUser } from "@/hooks/useUser";
import { Button, Flex, Image, Text } from "@chakra-ui/react";
import { useNavigate } from "react-router";
import { WhatsAppContactButton } from "../molecules";
import { FaInstagram } from "react-icons/fa";
import { MdOutlineAdd } from "react-icons/md";
import { colors } from "@/theme";
import { DrawerMenu } from "@/navigation/drawer/DrawerMenu";

export const Header = () => {
  const { user } = useUser();
  const nav = useNavigate();
  const goToHome = () => nav("/");

  const handleInstagram = () => {
    window.open("https://www.instagram.com/puksilokok/", "_blank");
  };

  return (
    <Flex
      dir="horizontal"
      alignItems={"center"}
      p={4}
      justifyContent={"space-between"}
      mb={4}
    >
      <Flex
        flexDir={["column", "column", "row"]}
        alignItems={"center"}
        onClick={goToHome}
        _hover={{ cursor: "pointer" }}
      >
        <Image
          src="/puksilokok_logo.png"
          width={["40px"]}
          aspectRatio={"1/1"}
          resize={"cover"}
          userSelect={"none"}
        />
        <Text
          fontFamily={"Montserrat"}
          ml={[2, 4]}
          fontWeight={"500"}
          fontSize={[15, 20]}
          userSelect={"none"}
        >
          Puksilokok
        </Text>
      </Flex>

      <Flex>
        {user ? (
          <Flex alignItems={"center"} mr={"8px"}>
            <Button
              borderRadius={"full"}
              onClick={() => {
                nav("/product-form");
              }}
              ml={"4px"}
              bgColor={colors.brown}
            >
              <Text display={{ base: "none", md: "flex" }}>
                Añadir producto
              </Text>
              <MdOutlineAdd size={18} />
            </Button>
          </Flex>
        ) : (
          <Flex alignItems={"center"} mr={"8px"}>
            <Button
              mr={"8px"}
              borderRadius={"full"}
              p={1}
              bg={colors.darkPink}
              onClick={handleInstagram}
            >
              <FaInstagram size={24} />
            </Button>
            <WhatsAppContactButton />
          </Flex>
        )}
        <DrawerMenu />
      </Flex>
    </Flex>
  );
};
