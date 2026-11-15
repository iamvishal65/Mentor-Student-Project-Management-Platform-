import { http, HttpResponse } from "msw";

export const authHandlers = [
  http.post("/api/auth/user/register", () => {
    return HttpResponse.json(
      { message: "Registration successful" },
      { status: 201 }
    );
  }),
];