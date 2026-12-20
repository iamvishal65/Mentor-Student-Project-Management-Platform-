import Logo from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link, useNavigate } from "react-router-dom";
import useUserAuth from "@/hooks/use-user-auth";

const GithubOAuthFailure = () => {
  const navigate = useNavigate();
  const { user } = useUserAuth();

  const isLoggedIn = !!user;

  const content = {
    title: isLoggedIn
      ? "GitHub Connection Failed"
      : "GitHub Login Failed",

    description: isLoggedIn
      ? "We couldn't connect your GitHub account. Please try again."
      : "We couldn't sign you in with GitHub. Please try again.",

    buttonText: isLoggedIn ? "Back to Projects" : "Back to Login",

    destination: isLoggedIn ? "/home" : "/sign-in",
  };

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <Link
          to="/"
          className="flex items-center gap-2 self-center font-medium"
        >
          <Logo />
          Team Sync.
        </Link>
      </div>

      <Card className="w-full max-w-sm">
        <CardContent className="pt-6 text-center">
          <h1 className="text-xl font-semibold">{content.title}</h1>

          <p className="mt-3 text-sm text-muted-foreground">
            {content.description}
          </p>

          <Button
            className="mt-5"
            onClick={() => navigate(content.destination)}
          >
            {content.buttonText}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default GithubOAuthFailure;