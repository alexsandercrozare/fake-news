import Navbar from "./components/Navbar";
import Ticker from "./components/Ticker";
import VideoEmbed from "./components/VideoEmbed";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <Ticker />
      <VideoEmbed />
      <NewsFeed />
      <Footer />
    </div>
  );
}