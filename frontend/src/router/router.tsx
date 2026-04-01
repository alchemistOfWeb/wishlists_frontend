import { createBrowserRouter, Navigate } from "react-router-dom"

import { ROUTES } from "../constants/routes"
import { ProtectedRoute } from "../components/ProtectedRoute"

import MainLayout from "../layouts/MainLayout"

import SignInPage from "../pages/auth/SignInPage"
import SignUpPage from "../pages/auth/SignUpPage"

import DashboardPage from "../pages/DashboardPage"
import WishlistListPage from "../pages/wishlist/WishlistListPage"
import WishlistPage from "../pages/wishlist/WishlistPage"
import EventsPage from "../pages/EventsPage"
import FriendsPage from "../pages/FriendsPage"
import ProfilePage from "../pages/ProfilePage"

export const router = createBrowserRouter([
  {
    path: ROUTES.LOGIN,
    element: <SignInPage />,
  },
  {
    path: ROUTES.REGISTER,
    element: <SignUpPage />,
  },
  {
    element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: ROUTES.DASHBOARD,
        element: <DashboardPage />,
      },
      {
        path: ROUTES.WISHLISTS,
        element: <WishlistListPage />,
      },
      {
        path: `${ROUTES.WISHLIST}/:id`,
        element: <WishlistPage />,
      },
      {
        path: ROUTES.EVENTS,
        element: <EventsPage />,
      },
      {
        path: ROUTES.FRIENDS,
        element: <FriendsPage />,
      },
      {
        path: ROUTES.PROFILE,
        element: <ProfilePage />,
      },
      {
        path: "/",
        element: (
          <Navigate to={ROUTES.WISHLISTS} />
        ),
      },
    ],
  },
])