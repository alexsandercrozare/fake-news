import type { NewsItem } from "../types";

interface NewsCardProps {
  news: NewsItem;
}

export default function NewsCard({ news }: NewsCardProps) {
  return (
    <article className="bg-white rounded-lg overflow-hidden border border-gray-200 hover:shadow-md transition-shadow">
      <img
        src={news.imageUrl}
        alt={news.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <span className="text-xs font-bold text-red-700 uppercase tracking-wide">
          {news.category}
        </span>
        <h2 className="text-lg font-bold text-gray-900 mt-1 leading-snug">
          {news.title}
        </h2>
        <p className="text-gray-600 text-sm mt-2 leading-relaxed">
          {news.summary}
        </p>
        <p className="text-gray-800 text-sm mt-3 leading-relaxed">
          {news.content}
        </p>
        <p className="text-gray-400 text-xs mt-4">{news.date}</p>
      </div>
    </article>
  );
}