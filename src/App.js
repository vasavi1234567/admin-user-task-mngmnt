import { useContext } from "react";
import { AuthProvider, AuthContext } from "./context/AuthContext";
import LoginForm from "./components/LoginForm";
import AdminDashboard from "./components/AdminDashboard";
import UserDashboard from "./components/UserDashboard";
import "./App.css"

const App = () => {
  const { role, logout } = useContext(AuthContext);

  if (!role) return <LoginForm />;

  return (
    <AuthProvider>
      <div className="todos">
        {role === "admin" && <AdminDashboard />}
        {role === "user" && <UserDashboard />}
        <button onClick={logout}>Logout</button>
      </div>
    </AuthProvider>
  );
};

export default App;
