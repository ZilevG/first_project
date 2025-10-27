import React, { type ReactNode } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import "../../styles/home.css";

interface HomeLayoutProps {
  children: ReactNode;
}

const HomeLayout: React.FC<HomeLayoutProps> = ({ children }) => {
  return (
    <div className="home-layout-wrapper">
      <Sidebar />
      <div className="home-main">
        <Header />
        <div className="home-content">{children}</div>
      </div>
    </div>
  );
};

export default HomeLayout;
