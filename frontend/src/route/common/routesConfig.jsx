import SignUp from "@/page/Auth/Sign-up";
import { AUTH_ROUTES, LANDINGPAGE_ROUTE, PROTECTED_ROUTES } from "./routePaths";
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
  { path: LANDINGPAGE_ROUTE.LANDING_PAGE, element: <LandingPage /> },
];

export const protectedRoutePaths = [
  { path: PROTECTED_ROUTES.MY_PROJECTS, element: <myProject /> },
  { path: PROTECTED_ROUTES.MY_PROFILE, element: <myProfile /> },
  { path: PROTECTED_ROUTES.ALL_PROJECTS, element: <all-projects /> },
  { path: PROTECTED_ROUTES.SETTINGS, element: <settings /> },
  { path: PROTECTED_ROUTES.HOME, element: <home /> },
  { path: PROTECTED_ROUTES.MESSAGES, element: <message /> },
];
