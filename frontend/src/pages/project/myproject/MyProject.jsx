import React from "react";
import MyProjectStructure from "./MyProjectStructure";
import ProjectCard from "../projectcard/ProjectCard";
import axiosInstance from "../../../lib/axios-api";
import { useNavigate } from "react-router-dom";
import { useRecoilValue } from "recoil";
import { userData } from "../../../recoil/UserData";
import { HiCurrencyYen } from "react-icons/hi2";

const MyProject = () => {
  const currentUser = useRecoilValue(userData);
  const navigate = useNavigate();
  async function githubAccess() {
    try {
      const res = await axiosInstance.get("/api/auth/github/check");
      if (!res?.data?.connected) {
        const API_URL = import.meta.env.VITE_API_URL;
        window.location.href = `${API_URL}/api/auth/github/redirect`;
      } else {
        console.log("Github already connected");
      }
    } catch (error) {
      console.log("Github access error:", error);
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4">
      <MyProjectStructure githubConnected={currentUser.github}handleClick={githubAccess} />
      <ProjectCard path={`/api/project/user/allProject`} allowDelete={true} />
    </div>
  );
};

export default MyProject;
