import episodes from "virtual:episodes";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Hero from "./components/home/Hero";
import Highlights from "./components/home/Highlights";
import EpisodesSection from "./components/home/EpisodesSection";

function App() {
  const documentCount = episodes.reduce((total, episode) => total + episode.documentos.length, 0);

  return (
    <div className="min-h-screen bg-white font-body text-navy-950">
      <Header />
      <main>
        <Hero episodeCount={episodes.length} documentCount={documentCount} />
        <Highlights />
        <EpisodesSection episodes={episodes} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
