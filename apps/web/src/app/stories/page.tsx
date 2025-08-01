
import Link from 'next/link';
import { stories } from '../stories';

const StoriesPage = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8" style={{ paddingTop: '120px' }}>
      <h1 className="font-playfair-display text-4xl font-bold text-navy mb-8">All Stories</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {Object.entries(stories).map(([id, story]) => (
          <div key={id} className="bg-soft-ivory rounded-lg shadow-md overflow-hidden flex flex-col min-h-[450px]">
            <div className="bg-warm-gray text-white font-bold p-4">{story.category}</div>
            <div className="p-6 flex-grow flex flex-col">
              <span className="text-muted-gold font-semibold text-sm">{story.category}</span>
              <h3 className="font-playfair-display text-2xl font-bold text-navy mt-2">{story.title}</h3>
              <p className="text-warm-gray mt-2 flex-grow">{story.content.substring(0, 100)}...</p>
              <div className="text-sm text-warm-gray mt-4">
                <span>By {story.author}</span>
                <span className="mx-2">•</span>
                <span>{story.readTime}</span>
              </div>
              <Link href={`/stories/${id}`} className="bg-burnt-sienna text-white font-bold py-2 px-4 rounded-full mt-6 self-start hover:bg-opacity-90 transition-colors">
                Read More
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StoriesPage;
