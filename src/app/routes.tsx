import { createBrowserRouter } from "react-router";
import { RootLayout } from "./components/layouts/RootLayout";
import { HomePage } from "./pages/HomePage";
import { GalleryPage } from "./pages/GalleryPage";
import { ArtworkDetailPage } from "./pages/ArtworkDetailPage";
import { VirtualTourPage } from "./pages/VirtualTourPage";
import { AdminDashboard } from "./pages/AdminDashboard";
import { ArtistDashboard } from "./pages/ArtistDashboard";
import { CuratorDashboard } from "./pages/CuratorDashboard";
import { LoginPage } from "./pages/LoginPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "gallery", element: <GalleryPage /> },
      { path: "artwork/:id", element: <ArtworkDetailPage /> },
      { path: "virtual-tour", element: <VirtualTourPage /> },
      { path: "admin", element: <AdminDashboard /> },
      { path: "artist", element: <ArtistDashboard /> },
      { path: "curator", element: <CuratorDashboard /> },
      { path: "login", element: <LoginPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);