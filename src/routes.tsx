import { createBrowserRouter } from "react-router";
import SiteLayout from "./components/SiteLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: SiteLayout,
    children: [
      {
        index: true,
        lazy: async () => ({ Component: (await import("./pages/HomePage")).default }),
      },
      {
        path: "products",
        lazy: async () => ({ Component: (await import("./pages/ProductsPage")).default }),
      },
      {
        path: "products/:productId",
        lazy: async () => ({
          Component: (await import("./pages/ProductDetailPage")).default,
        }),
      },
      {
        path: "technology",
        lazy: async () => ({ Component: (await import("./pages/TechnologyPage")).default }),
      },
      {
        path: "about",
        lazy: async () => ({ Component: (await import("./pages/AboutPage")).default }),
      },
      {
        path: "contact",
        lazy: async () => ({ Component: (await import("./pages/ContactPage")).default }),
      },
      {
        path: "*",
        lazy: async () => ({ Component: (await import("./pages/NotFoundPage")).default }),
      },
    ],
  },
]);
