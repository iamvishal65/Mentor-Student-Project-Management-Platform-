import SignUp from "@/page/Auth/Sign-up";
import { AUTH_ROUTES, LANDINGPAGE_ROUTE } from "./routePaths";
import SignIn from "@/page/Auth/Sign-in";
import LandingPage from "@/page/landing/LandingPage";

export const authenticationRoutePaths = [
  {
    path: AUTH_ROUTES.SIGN_IN,
    element: <SignIn />,
  },
  {
    path: AUTH_ROUTES.SIGN_UP,
    element: <SignUp />,
  },
];

export const landingPageRoutePaths = [
  { path: LANDINGPAGE_ROUTE.LANDING_PAGE, element: <LandingPage/> },
];


