import { getHeroData } from "./lib/getHeroData";
import { getProjects } from "./lib/getProjects";
import ScrollLayout from "./components/layout/ScrollLayout";

export default async function Home() {
  const [heroData, projects] = await Promise.all([
    getHeroData(),
    getProjects(),
  ]);

  return <ScrollLayout heroData={heroData} projects={projects} />;
}
