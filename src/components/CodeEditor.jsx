import React, { useState } from "react";
import Editor from "@monaco-editor/react";

const CodeEditor = () => {
  const [code, setCode] = useState("// Write your code here");

  return (
    <div className="p-6 bg-white shadow-md rounded-xl w-[90%] mx-auto my-6">
      <h2 className="text-xl font-bold text-gray-700 mb-3">💻 Monaco Code Editor</h2>
      <Editor
        height="400px"
        defaultLanguage="javascript"
        defaultValue={code}
        theme="vs-dark"
        onChange={(value) => setCode(value)}
      />
    </div>
  );
};

export default CodeEditor;
