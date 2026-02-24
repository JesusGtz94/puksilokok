import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { queryClient } from "./queryClient";
import { Provider as ChakraProvider } from "@/components/ui/provider.tsx";

import { Toaster } from "./components/ui/toaster";

import { UserContextProvider } from "./components/providers/UserProvider";
import { RootRouter } from "./navigation/RootRouter";
import { CategoryContextProvider } from "./components/providers/CategoryContextProvider";
import { CreateCategoriesModal } from "./components/organisms/CreateCategoriesModal";

function App() {
  return (
    <ChakraProvider>
      <QueryClientProvider client={queryClient}>
        <UserContextProvider>
          <CategoryContextProvider>
            <RootRouter />
            <ReactQueryDevtools />
            <Toaster />
            <CreateCategoriesModal />
          </CategoryContextProvider>
        </UserContextProvider>
      </QueryClientProvider>
    </ChakraProvider>
  );
}

export default App;
