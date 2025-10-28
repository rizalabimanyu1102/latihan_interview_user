import { Route, Routes } from "react-router-dom";
import { Home } from "./Pages/Home";
import { About } from "./Pages/About";
import { Profil } from "./Pages/Profil";
import { LayoutNotLogin } from "./Layout/LayoutNotLogin";
import { Register } from "./Pages/Register";
import { Login } from "./Pages/Login";
import { LayoutLogin } from "./Layout/LayoutLogin";

export const App = () => {
  return (
    <Routes>
      <Route path="/" element={<LayoutLogin />}>
        <Route path="" element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="profil" element={<Profil />} />
      </Route>
      <Route path="/" element={<LayoutNotLogin />}>
        <Route path="register" element={<Register />} />
        <Route path="login" element={<Login />} />
      </Route>
    </Routes>
  );
};
