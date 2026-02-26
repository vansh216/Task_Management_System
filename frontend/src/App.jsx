import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import SignIn from "./Pages/Signin";
import SignUp from "./Pages/Signup";
import Home   from "./Pages/Home";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"       element={<Navigate to="/signin" replace />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/home"   element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}