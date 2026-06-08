import { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import { Login } from "./pages/auth/Login";
import { Register } from "./pages/auth/Register";
import { MainLayout } from "./layouts/MainLayout";
import { ForgotPassword } from "./pages/auth/ForgotPassword";
import { Profile } from "./components/profile/Profile";
import { AppRoutes } from "./routes/AppRoutes";
function App() {
  const [count, setCount] = useState(0);

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
