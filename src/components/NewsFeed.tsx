import { news } from "../data/news";
import NewsCard from "./NewsCard";

export default function NewsFeed() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {news.map((item) => (
          <NewsCard key={item.id} news={item} />
        ))}
      </div>

      <div className="flex justify-center mt-8">
        <button className="bg-red-800 hover:bg-red-900 text-white text-sm font-bold tracking-widest uppercase px-8 py-3 rounded transition-colors">
          Ver mais
        </button>
      </div>
    </main>
  );
}