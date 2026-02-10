import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Counter } from "./Counter";
import { Table } from "./Table";
import { useData } from "./useData";
import { useState } from "react";

function App() {
  const [search, setSearch] = useState("");
  const rows = useData(search);

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div style={{ display: "flex", gap: 24 }}>
        <input value={search} onChange={(e) => setSearch(e.target.value)} />
        <span>Rows found: {rows.length}</span>
      </div>
      <div className="card">
        <Counter />
      </div>
      <Table rows={rows} search={search} />
    </>
  );
}

export default App;
