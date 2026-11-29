import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SKTechGamer Music Playlist",
  referrer: "origin",
};

const playlistUrl =
  "https://www.youtube.com/embed/videoseries?list=PLrGGLi32Xg8ZLEW0mZTHeOhIigr5J4EMO&autoplay=1&controls=1";

export default function PlaylistPage() {
  return (
    <main
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100dvh",
        margin: 0,
        padding: 0,
        overflow: "hidden",
        background: "#000",
      }}
    >
      <iframe
        src={playlistUrl}
        title="SKTechGamer YouTube Music Playlist"
        width="100%"
        height="100%"
        style={{ display: "block", border: 0 }}
        referrerPolicy="origin"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    </main>
  );
}
