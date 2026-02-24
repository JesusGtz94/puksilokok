import { Button, CloseButton, Drawer, Flex, Portal } from "@chakra-ui/react";
import { DrawerMenuContent } from "./components/DrawerMenuContent";
import { TbMenu2 } from "react-icons/tb";
import { colors } from "@/theme";
import { useNavigate } from "react-router";
import { useUser } from "@/hooks/useUser";
import { toaster } from "@/components/ui/toaster";

export const DrawerMenu = () => {
  const { logout, user } = useUser();
  const nav = useNavigate();

  const goToHome = () => nav("/");
  const handleLogout = () => {
    logout();
    goToHome();
    toaster.success({ description: "Sesión cerrada correctamente." });
  };

  return (
    <Drawer.Root size={["full", "md"]}>
      <Drawer.Trigger asChild>
        <Button variant="ghost" size={"xl"} p={"0px"} color={colors.brown}>
          <TbMenu2 />
        </Button>
      </Drawer.Trigger>
      <Portal>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content bg={colors.cream}>
            <Drawer.Body>
              <DrawerMenuContent />
            </Drawer.Body>
            <Drawer.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Drawer.CloseTrigger>
            {user && (
              <Drawer.Footer justifyContent={"center"}>
                <Flex
                  flexDir={"column"}
                  gap={"8px"}
                  w={"100%"}
                  justify={"center"}
                  alignItems={"center"}
                >
                  <Drawer.Trigger asChild>
                    <Button
                      variant={"outline"}
                      bg={colors.cream}
                      borderColor={colors.brandPink}
                      color={colors.brandPink}
                      _hover={{
                        bgColor: colors.creamMedium,
                      }}
                      w={"90%"}
                      onClick={() => nav("/categories-manager")}
                      size={"xs"}
                    >
                      Editor de Categorías
                    </Button>
                  </Drawer.Trigger>
                  <Drawer.Trigger asChild>
                    <Button
                      bg={colors.darkBrown}
                      w={"90%"}
                      onClick={handleLogout}
                    >
                      Cerrar sesión
                    </Button>
                  </Drawer.Trigger>
                </Flex>
              </Drawer.Footer>
            )}
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  );
};
