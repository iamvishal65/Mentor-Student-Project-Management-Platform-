import React from "react";
import logo from "@/assets/logo.png";


const Logo = (props) => {
 
  return (
    <div className="flex items-center justify-center sm:justify-start">
      
        <img
          src={logo}
          alt="Being dev"
          width={30}
          height={30}
          className="h-8 w-8 object-contain"
        />
    </div>
  );
};

export default Logo;
