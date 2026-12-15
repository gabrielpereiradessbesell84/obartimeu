import { useEffect, useState } from "react";
import { demoStudies, type Study } from "@/services/studyService";
const KEY = "obartimeu-library-v1";
export function useStudyLibrary() {
  const [studies, setStudies] = useState<Study[]>(demoStudies);
  const [notebooks, setNotebooks] = useState(["Meu caminho de fé", "Cartas de Paulo"]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const data = JSON.parse(raw);
        if (
          Array.isArray(data.studies) &&
          data.studies.every(
            (s: Study) =>
              typeof s.id === "string" && typeof s.notes === "string" && Array.isArray(s.tags),
          )
        )
          setStudies(data.studies);
        if (
          Array.isArray(data.notebooks) &&
          data.notebooks.every((n: unknown) => typeof n === "string")
        )
          setNotebooks(data.notebooks);
      }
    } catch {
      /* Keep demo data when browser storage is unavailable. */
    }
    setReady(true);
  }, []);
  function persist(nextStudies: Study[], nextNotebooks = notebooks) {
    localStorage.setItem(KEY, JSON.stringify({ studies: nextStudies, notebooks: nextNotebooks }));
    setStudies(nextStudies);
    setNotebooks(nextNotebooks);
  }
  return { studies, notebooks, ready, persist };
}
