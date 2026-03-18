import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import ProductList from "./pages/ProductList";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
// import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import { ThemeProvider } from "./context/ThemeProvider";
import Header from "./components/Header";
import { Provider } from "react-redux";
import store from "./utils/store";
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";

// const GET_LOCATIONS = gql`
//   query GetLocations {
//     locations {
//       id
//       name
//       description
//       photo
//     }
//   }
// `;

const App = () => {
  // const { loading, error, data } = useQuery(GET_LOCATIONS);
  const Login = lazy(() => import("./pages/Login"));

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
    },
    {
      path: "/product/:categoryName",
      element: <ProductList />,
    },
    {
      path: "/product",
      element: <ProductList />,
    },
    {
      path: "/product/:categoryName/:id",
      element: <ProductDetail />,
    },
    {
      path: "/cart",
      element: <Cart />,
    },
    {
      path: "/checkout",
      element: <Checkout />,
    },
    {
      path: "/register",
      element: <Register />,
    },
    {
      path: "/login",
      element: (
        <Suspense fallback={<div>Loading...</div>}>
          <Login />
        </Suspense>
      ),
    },
    {
      path: "/profile",
      element: <Profile />,
    },
  ]);

  return (
    <Provider store={store}>
      <ThemeProvider>
        <main className="overflow-x-clip">
          <RouterProvider router={router} />
        </main>
      </ThemeProvider>
    </Provider>
  );
};

export default App;
