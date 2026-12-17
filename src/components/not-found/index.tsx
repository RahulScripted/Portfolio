import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ScribbleStorm404 from "./scribble-storm";

function setRobots(content: string) {
  let tag = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
  if (!tag) {
    tag = document.createElement("meta");
    tag.name = "robots";
    document.head.appendChild(tag);
  }
  const previous = tag.content;
  tag.content = content;
  return () => {
    tag.content = previous;
  };
}

export default function NotFound() {
  const navigate = useNavigate();

  useEffect(() => {
    const title = document.title;
    document.title = "Page not found | Rahul Goswami";
    const restoreRobots = setRobots("noindex, nofollow");
    return () => {
      document.title = title;
      restoreRobots();
    };
  }, []);

  return (
    <main className="bg-paper">
      <ScribbleStorm404
        onHome={(e) => {
          e.preventDefault();
          navigate("/");
        }}
      />
    </main>
  );
}
