import { getProjects } from "@/lib/getProjects";
import ProjectsClient from "./ProjectsClient";

export default async function Projects() {
  const projects = await getProjects();

  return (
    <section id="projects" className="py-20 md:py-28 text-white">
      <ProjectsClient projects={projects} />
    </section>
  );
}
