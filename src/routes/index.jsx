import { createBrowserRouter } from "react-router-dom";
import LandingPage from "../pages/landingpage";
import CreateRoom from "../pages/CreateRoom";
import JoinRoom from "../pages/JoinRoom";
import WaitingRoom from "../pages/WaitingRoom";
import GameRoom from "../pages/GameRoom";
import Results from "../pages/Results";

export const router = createBrowserRouter([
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
  // Catch all route - redirect to home
  {
    path: "*",
    element: <LandingPage />,
  },
]);

export default router;
