import { useState } from "react";

export default function AddProjectForm({ addProject }) {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addProject(name);
    setName("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="New project"
      />
      <button type="submit">Add</button>
    </form>
  );
}