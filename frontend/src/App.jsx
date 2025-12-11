import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Users from "./pages/Users";
import CreateUser from "./pages/CreateUser";
import EditUser from "./pages/EditUser";
import UserDetail from "./pages/UserDetail";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

        <Route path="/" element={<Layout />}>
        
          <Route
            path="/users"
            element={
              <ProtectedRoute>
                <Users />
              </ProtectedRoute>
            }
          />

          <Route path="/users/create" element={
            <ProtectedRoute>
              <CreateUser />
            </ProtectedRoute>
          } />

          <Route path="/users/edit/:id" element={<EditUser />} />

          <Route path="/users/:id" element={
            <ProtectedRoute>
              <UserDetail />
            </ProtectedRoute>
          } />

        </Route>

    </Routes>
  );
}

export default App;
