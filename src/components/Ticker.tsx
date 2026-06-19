export default function Ticker() {
  return (
    <div className="bg-neutral-900 overflow-hidden whitespace-nowrap py-2 border-t-2 border-red-700">
      <div className="inline-block animate-ticker">
        <span className="text-white text-sm font-medium tracking-wide pr-16">
          <b className="text-red-500 font-bold">Fake News</b> — O portal de notícias que você não deve acreditar
        </span>
        <span className="text-white text-sm font-medium tracking-wide pr-16">
          <b className="text-red-500 font-bold">Fake News</b> — O portal de notícias que você não deve acreditar
        </span>
      </div>
    </div>
  );
}