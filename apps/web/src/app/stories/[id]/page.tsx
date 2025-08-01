
import { stories } from '../../stories';

const StoryPage = ({ params }: { params: { id: string } }) => {
  const story = stories[params.id as keyof typeof stories];

  if (!story) {
    return <div>Story not found</div>;
  }

  return (
    <div className="container" style={{ paddingTop: '120px' }}>
      <div className="story-content" dangerouslySetInnerHTML={{ __html: story.content }}></div>
    </div>
  );
};

export default StoryPage;
