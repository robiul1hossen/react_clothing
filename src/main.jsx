import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import About from "./components/About/About.jsx";
import Collection from "./components/Collection/Collection.jsx";
import Contact from "./components/Contact/Contact.jsx";
import Banner from "./components/Banner/Banner.jsx";
import ClothDetails from "./components/ClothDetails/ClothDetails.jsx";
import Cart from "./components/Cart/Cart.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        Component: Banner,
      },
      {
        path: "/collection",
        loader: async () => {
          const res = await fetch("/products.json");
          const data = await res.json();
          return data;
        },
        Component: Collection,
      },
      {
        path: "/about",
        Component: About,
      },
      {
        path: "/contact",
        Component: Contact,
      },
      {
        path: "/collection/details/:id",
        element: <ClothDetails />,
        loader: async ({ params }) => {
          const res = await fetch("/products.json");
          const data = await res.json();
          return data.find((p) => p.id === parseInt(params.id));
        },
      },
      {
        path: "/cart",
        Component: Cart,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
