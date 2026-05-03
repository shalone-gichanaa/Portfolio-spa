import ProjectCard from "./ProjectCard";

export default function ProjectList({ projects, search }) {
  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="list">
      {filteredProjects.length > 0 ? (
        filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))
      ) : (
        <p>No projects found</p>
      )}
    </div>
  );
}