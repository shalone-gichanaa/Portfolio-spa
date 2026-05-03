import { useState } from "react";
import SearchBar from "./components/SearchBar";
import AddProjectForm from "./components/AddProjectForm";
import ProjectList from "./components/ProjectList";
import "./index.css";

function App() {
  const [projects, setProjects] = useState([
    { id: 1, name: "Portfolio Website" },
    { id: 2, name: "E-commerce App" },
    { id: 3, name: "Blog Platform" }
  ]);

  const [search, setSearch] = useState("");

  // ADD PROJECT
  const addProject = (name) => {
    const newProject = {
      id: Date.now(),
      name
    };
    setProjects([...projects, newProject]);
  };

  return (
    <div className="container">
      <h1>My Portfolio</h1>

      <SearchBar setSearch={setSearch} />

      <AddProjectForm addProject={addProject} />

      <ProjectList projects={projects} search={search} />
    </div>
  );
}

export default App;