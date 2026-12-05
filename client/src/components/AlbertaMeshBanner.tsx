import { useEffect } from "react";

const RESIZE_SCRIPT_ID = "albertamesh-banner-resize";

export default function AlbertaMeshBanner() {
  useEffect(() => {
    // Load after React mounts the iframe; a JSX script alone may not execute.
    // Keep one helper per document so remounts do not duplicate its listeners.
    if (document.getElementById(RESIZE_SCRIPT_ID)) return;
    const script = document.createElement("script");
    script.id = RESIZE_SCRIPT_ID;
    script.src = "https://albertamesh.ca/embed/resize.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <iframe
      src="https://albertamesh.ca/embed/banner.html?id=hub"
      title="Mesh Monitoring Hub - AlbertaMesh.ca"
      style={{ width: "100%", height: "205px", border: 0, overflow: "hidden", display: "block" }}
      scrolling="no"
      loading="lazy"
    />
  );
}
