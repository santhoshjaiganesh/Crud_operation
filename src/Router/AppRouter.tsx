import { Button } from "@/components/ui/button";
import { Login } from "@/Login";
import UserTable from "@/Table/UserTable";
import ProtectedRoute from "@/utlis/ProtectedRoute";
import { useState } from "react";

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function AppRouter() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const login = () => {
    setIsAuthenticated(true);
  };
  // const logout = () => {
  //   setIsAuthenticated(false);
  // };

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<ProtectedRoute isAuthenticated={isAuthenticated} />}>
            <Route path="/user" element={<UserTable />} />
          </Route>

          <Route path="/" element={<Login login={login} />} />

          <Route path="/home" element={<div>Home Page</div>} />

          <Route
            path="/*"
            element={
              <>
                <div className=""> Not Found</div>

                <Link to="/">
                  <Button variant="default">Go to Login</Button>
                </Link>
              </>
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default AppRouter;
