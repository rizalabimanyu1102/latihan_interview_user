import React from "react";
import { Link } from "react-router-dom";

export const Header = () => {
  return (
    <header className="flex bg-amber-500 text-white justify-between p-5">
      <p>LATIHAN</p>
      <nav>
        <ul className="flex gap-5">
          <Link to={"/"}>
            <li>Home</li>
          </Link>
          <Link to={"/about"}>
            <li>About</li>
          </Link>
          <Link to={"/profil"}>
            <li>Profil</li>
          </Link>
        </ul>
      </nav>
    </header>
  );
};
