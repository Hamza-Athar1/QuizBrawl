import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LandingPage from "./src/pages/LandingPage";
import CreateRoom from "./src/pages/CreateRoom";
import JoinRoom from "./src/pages/JoinRoom";
import WaitingRoom from "./src/pages/WaitingRoom";
import GameRoom from "./src/pages/GameRoom";
import Results from "./src/pages/Results";

const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/create-room",
    element: <CreateRoom />,
  },
  {
    path: "/join-room",
    element: <JoinRoom />,
  },
  {
    path: "/room/:roomCode",
    element: <WaitingRoom />,
  },
  {
    path: "/game/:roomCode",
    element: <GameRoom />,
  },
  {
    path: "/results/:roomCode",
    element: <Results />,
  },
  {
    path: "*",
    element: <LandingPage />, // Fallback to home page for unknown routes
  },
]);

export default function Routes() {
  return <RouterProvider router={router} />;
}
