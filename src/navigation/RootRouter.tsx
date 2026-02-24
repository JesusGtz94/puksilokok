import { Header } from "@/components/atoms";
import { useAuthListener } from "@/hooks/useAuthListener";
import { useUser } from "@/hooks/useUser";
import { CategoriesManager } from "@/pages/CategoriesManager";
import { CreateProductForm } from "@/pages/CreateProductForm";
import { Home } from "@/pages/Home";
import { HowToBuy } from "@/pages/HowToBuy";
import { LoginForm } from "@/pages/LoginForm";
import { ProductDetails } from "@/pages/ProductDetails";
import { colors } from "@/theme";
import { Text } from "@chakra-ui/react";
import { BrowserRouter, Outlet, Route, Routes } from "react-router";

const FOOTERS = [
  "Velas fabricadas con amor y cuidado desde México 🤎",
  "✨ Velas hechas a mano con dedicación y alma mexicana 🤎",
  "Velas mexicanas que transforman cualquier rincón 🤎",
  "Fabricadas con pasión, desde México para ti 🤎",
  "Un recuerdo inolvidable con alma mexicana 🤎",
];

export const RootRouter = () => {
  useAuthListener();
  const { user } = useUser();

  return (
    <BrowserRouter>
      <Routes>
        <Route
          element={
            <>
              <Header />
              <Outlet />
              <Text
                textAlign={"center"}
                py={"24px"}
                px={"8px"}
                fontSize={"18px"}
                fontWeight={"semibold"}
                color={colors.darkPink}
              >
                {user
                  ? "Sitio web construido con amor, para el amor de mi vida 🤎"
                  : FOOTERS[Math.floor(Math.random() * FOOTERS.length)]}
              </Text>
            </>
          }
        >
          <Route element={<Home />} path="/:categoryName?" />
          <Route element={<ProductDetails />} path="/product/:id" />
          <Route element={<CreateProductForm />} path="/product-form/:id?" />
          <Route element={<LoginForm />} path="/login" />
          <Route element={<HowToBuy />} path="/how-to-buy" />
          <Route element={<CategoriesManager />} path="/categories-manager" />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
