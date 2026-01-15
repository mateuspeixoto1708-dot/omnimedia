import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useFeed } from '../context/FeedContext';
import PostCard from '../components/PostCard';
import PaymentModal from '../components/PaymentModal';

const SocialFeed: React.FC = () => {
  const { platform } = useParams<{ platform?: string }>();
  const [donateTo, setDonateTo] = useState<string | null>(null);
  const { posts } = useFeed();
  
  // Infinite Scroll State
  const [visibleCount, setVisibleCount] = useState(20);
  const loaderRef = useRef<HTMLDivElement>(null);
  
  // Normalize platform string to Enum
  const currentPlatform = platform 
    ? platform.charAt(0).toUpperCase() + platform.slice(1) 
    : 'General';

  const filteredPosts = currentPlatform === 'General'
    ? posts
    : posts.filter(p => p.platform.toLowerCase() === platform?.toLowerCase());

  // Reset scroll and count when changing platform
  useEffect(() => {
    setVisibleCount(20);
    window.scrollTo(0, 0);
  }, [currentPlatform]);

  // Intersection Observer for Infinite Scroll
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setVisibleCount((prev) => prev + 20);
      }
    }, { rootMargin: '200px' });

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => {
      if (loaderRef.current) {
        observer.unobserve(loaderRef.current);
      }
    };
  }, [filteredPosts]);

  const displayedPosts = filteredPosts.slice(0, visibleCount);

  return (
    <div className="max-w-2xl mx-auto pb-20 md:pb-0">
      <header className="sticky top-0 z-30 bg-surface/80 backdrop-blur-md p-4 border-b border-slate-700 mb-6 rounded-b-xl transition-all">
        <h2 className="text-xl font-bold flex items-center gap-2 text-white">
          {currentPlatform === 'General' ? 'Feed Global' : currentPlatform}
          <span className="text-xs font-normal text-slate-400 bg-dark px-2 py-1 rounded-full">
            {filteredPosts.length} Posts
          </span>
        </h2>
      </header>

      <div className="space-y-6 px-4">
        {displayedPosts.map((post) => (
          <PostCard 
            key={post.id} 
            post={post} 
            onDonate={(name) => setDonateTo(name)} 
          />
        ))}
        
        {displayedPosts.length === 0 && (
          <div className="text-center py-10 text-slate-500">
            Nenhum post encontrado nesta categoria.
          </div>
        )}

        {/* Loading Trigger Element */}
        {displayedPosts.length < filteredPosts.length && (
          <div ref={loaderRef} className="py-8 text-center">
            <div className="inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
      </div>

      <PaymentModal 
        isOpen={!!donateTo}
        onClose={() => setDonateTo(null)}
        recipientName={donateTo || ''}
        type="donation"
      />
    </div>
  );
};

export default SocialFeed;