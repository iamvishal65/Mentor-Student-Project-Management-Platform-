import React from "react";
import Navbar from "../../components/sidebar/Navbar";
import { Link } from "react-router-dom";
import { ImageIcon } from "lucide-react";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

/*
  To add your real images:
  put the file in /public (e.g. /public/images/explore.png)
  and set image: "/images/explore.png" below.
  While image is null, a placeholder space is shown.
*/
const features = [
  {
    title: "Explore Projects",
    subtitle: "Discover projects built by other developers.",
    body: "Browse projects shared by other students and developers, explore different ideas, learn from their implementations, and get inspired to build your own projects.",
    image: null,
    card: "border-sky-200/70 bg-gradient-to-br from-white via-sky-50 to-indigo-100/70",
    heading: "text-sky-950",
    sub: "text-sky-700",
    text: "text-slate-700",
    slot: "border-sky-300/70 bg-gradient-to-br from-sky-100 to-indigo-200/70 text-sky-600",
  },
  {
    title: "Get Mentorship",
    subtitle: "Upload a project and get mentor guidance.",
    body: "Connect with experienced mentors, receive feedback, and get guidance throughout your project development.",
    image: null,
    card: "border-violet-200/70 bg-gradient-to-br from-white via-violet-50 to-fuchsia-100/70",
    heading: "text-violet-950",
    sub: "text-violet-700",
    text: "text-slate-700",
    slot: "border-violet-300/70 bg-gradient-to-br from-violet-100 to-fuchsia-200/70 text-violet-600",
  },
  {
    title: "Connect & Collaborate",
    subtitle: "Chat with mentors and fellow developers.",
    body: "Connect with mentors and other developers, exchange ideas, discuss project challenges, share knowledge, and collaborate on new opportunities.",
    image: null,
    card: "border-emerald-200/70 bg-gradient-to-br from-white via-emerald-50 to-teal-100/70",
    heading: "text-emerald-950",
    sub: "text-emerald-700",
    text: "text-slate-700",
    slot: "border-emerald-300/70 bg-gradient-to-br from-emerald-100 to-teal-200/70 text-emerald-600",
  },
];

const footerLinks = [
  { to: "/community", label: "Community" },
  { to: "/support", label: "Support" },
  { to: "/feedback", label: "Feedback" },
  { to: "/about", label: "About Us" },
  { to: "/privacy", label: "Privacy Policy" },
];

const ImageSlot = ({ src, alt, className }) => (
  <div
    className={`flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl border-2 border-dashed ${
      src ? "border-transparent" : className
    }`}
  >
    {src ? (
      <img src={src} alt={alt} className="h-full w-full object-cover" />
    ) : (
      <div className="flex flex-col items-center gap-2">
        <ImageIcon className="h-12 w-12" strokeWidth={1.5} />
        <span className="text-sm font-medium">Image space</span>
      </div>
    )}
  </div>
);

const LandingPage = () => {
  return (
    <div className="flex h-svh w-full flex-col overflow-hidden bg-gradient-to-b from-slate-50 to-white">
      {/* Navbar stays fixed at the top */}
      <div className="shrink-0">
        <Navbar />
      </div>

      {/* Only this area scrolls */}
      <div className="flex-1 overflow-y-auto">
      <main className="mx-auto flex min-h-full w-full max-w-6xl flex-col gap-10 px-4 py-12 md:px-8">
        {/* Hero Card */}
        <Card className="border-slate-200/70 bg-gradient-to-br from-sky-100 via-violet-100 to-emerald-100 px-6 py-16 shadow-sm md:px-16 md:py-28">
          <div className="flex flex-col items-start gap-8">
            <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight text-slate-900 sm:text-6xl md:text-7xl lg:text-8xl">
              Build projects &
              <br />
              Learn from mentors.
            </h1>

            <p className="max-w-2xl text-lg leading-relaxed text-slate-700 md:text-2xl">
              Share what you are building, get feedback from experienced
              developers, and grow together with a community of builders.
            </p>

            <Link
              to="/sign-up"
              className="rounded-full bg-slate-900 px-8 py-4 text-lg font-semibold text-white shadow-md transition-colors hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              Get Started
            </Link>
          </div>
        </Card>

        {/* Feature Cards: one per row, image beside the text */}
        <div className="flex flex-col gap-10">
          {features.map((f, i) => (
            <Card
              key={f.title}
              className={`${f.card} p-2 shadow-sm transition-shadow duration-300 hover:shadow-xl md:p-6`}
            >
              <div
                className={`grid grid-cols-1 items-center gap-8 md:grid-cols-2 ${
                  i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="flex flex-col gap-4">
                  <CardHeader className="p-0">
                    <CardTitle
                      className={`text-3xl font-bold md:text-4xl ${f.heading}`}
                    >
                      {f.title}
                    </CardTitle>
                    <CardDescription className={`text-lg ${f.sub}`}>
                      {f.subtitle}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="p-0">
                    <p className={`text-lg leading-relaxed ${f.text}`}>
                      {f.body}
                    </p>
                  </CardContent>
                </div>

                <ImageSlot src={f.image} alt={f.title} className={f.slot} />
              </div>
            </Card>
          ))}
        </div>

        {/* Footer */}
        <footer className="mt-auto border-t pt-6">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex flex-wrap justify-center gap-5 text-sm text-muted-foreground">
              {footerLinks.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="hover:text-foreground"
                >
                  {l.label}
                </Link>
              ))}
            </div>

            <p className="text-sm text-muted-foreground">
              © 2026 Being Dev. All rights reserved.
            </p>
          </div>
        </footer>
      </main>
      </div>
    </div>
  );
};

export default LandingPage;

