import { db } from "./firebase";
import { collection, getDocs, query, orderBy, Timestamp } from "firebase/firestore";

export type Project = {
  id: string;
  name: string;
  description: string;
  img: string | null;
  video?: string | null;
  category_id: string;
  git_link?: string;
  live_link?: string;
  view_live_id: string;
  usecase_pdf?: string | null;
  createdAt?: number;
};

export async function getProjects(): Promise<Project[]> {
  const q = query(collection(db, "projects"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);

  return snap.docs.map((doc) => {
    const data = doc.data();
    const createdAt =
      data.createdAt instanceof Timestamp
        ? data.createdAt.toMillis()
        : typeof data.createdAt === "number"
        ? data.createdAt
        : undefined;

    return {
      id: doc.id,
      name: data.name ?? "",
      description: data.description ?? "",
      img: data.img ?? null,
      video: data.video ?? null,
      category_id: data.category_id ?? "",
      git_link: data.git_link ?? "",
      live_link: data.live_link ?? "",
      view_live_id: data.view_live_id ?? "",
      usecase_pdf: data.usecase_pdf ?? null,
      createdAt,
    };
  });
}
