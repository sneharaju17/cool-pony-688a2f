import { useState } from "react";
import Signup from "./components/Signup";
import Login from "./components/Login";
import CreateTodo from "./components/CreateTodo";
import TodoList from "./components/TodoList";
import "./index.css";

function App() {
  const [step, setStep] = useState("login");
  const [refresh, setRefresh] = useState(false); // ✅ added

  const handleLoginSuccess = () => {
    setStep("signup");
  };

  const handleSignupSuccess = () => {
    setStep("todo");
  };

  const handleCreateTodoSuccess = () => {
    setRefresh(prev => !prev); // ✅ trigger refresh
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Todo App</h1>

        {step === "login" && (
          <Login onLoginSuccess={handleLoginSuccess} />
        )}

        {step === "signup" && (
          <Signup onSignupSuccess={handleSignupSuccess} />
        )}

        {step === "todo" && (
          <>
            <CreateTodo onCreateTodoSuccess={handleCreateTodoSuccess} />
            <TodoList refresh={refresh} /> {/* ✅ pass prop */}
          </>
        )}
      </div>
    </div>
  );
}

export default App;



