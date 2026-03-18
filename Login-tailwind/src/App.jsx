import React, { useState } from "react";
import Login from "./components/Login";
import Signup from "./components/Signup";

function App() {
  const [page, setPage] = useState("login");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      {page === "login" ? <Login switchPage={() => setPage("signup")} /> 
                        : <Signup switchPage={() => setPage("login")} />}
    </div>
  );
}

export default App;