import Logo from "@/components/logo/Logo";
import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {

  return (
    <header className="w-full bg-black text-white">
      <div className="flex w-full items-center justify-between px-2 py-2 md:px-4">
        {/*LEFT:dropdown (on logged in only )+logo +name(appp when not logged in and  page when logged in)*/}
        
        <Link
          to="/"
          className="flex items-center gap-2 self-center font-medium"
        >
          <Logo />
          Being Dev
        </Link>

        <div className="flex items-center whitespace-nowrap">
          <Link
            to="/sign-in"
            className="rounded-xl p-1 transition-colors hover:bg-slate-300 hover:text-black"
          >
            Login
          </Link>
          <span className="p-1">/</span>
          <Link
            to="/sign-up"
            className="rounded-xl p-1 transition-colors hover:bg-slate-300 hover:text-black"
          >
            Register
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
