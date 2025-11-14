import { useEffect, useState } from "react";
import CodeEditor from "./components/CodeEditor";

function App() {
  const [apiMessage, setApiMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:4000/")
      .then((res) => res.text())
      .then((data) => setApiMessage(data));
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <h1 className="text-3xl font-bold text-primary mb-4">Greenhorn Project Setup ✅</h1>
      <p className="text-gray-700 mb-6">Backend says: {apiMessage}</p>
      <CodeEditor />
    </div>
  );
}

export default App;
