import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Video, Filter, Users } from 'lucide-react';
import { getTimelineEntries } from '../utils/timelineUtils';

const Timeline = () => {
  const [timelineEntries, setTimelineEntries] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get timeline entries from utilities
    const entries = getTimelineEntries();
    
    setTimeout(() => {
      setTimelineEntries(entries);
      setLoading(false);
    }, 500);
  }, []);

  const getIcon = (type) => {
    switch (type) {
      case 'call':
        return <Phone size={20} className="text-gray-600" />;
      case 'text':
        return <MessageCircle size={20} className="text-gray-600" />;
      case 'video':
        return <Video size={20} className="text-gray-600" />;
      case 'meetup':
        return <Users size={20} className="text-yellow-500" />;
      default:
        return null;
    }
  };

  const getIconBg = (type) => {
    switch (type) {
      case 'call':
        return 'bg-gray-100';
      case 'text':
        return 'bg-gray-100';
      case 'video':
        return 'bg-gray-100';
      case 'meetup':
        return 'bg-yellow-100';
      default:
        return 'bg-gray-100';
    }
  };

  const filteredEntries = timelineEntries.filter(entry => {
    if (filter === 'all') return true;
    return entry.type === filter;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="px-6 py-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Timeline</h1>
        
        {/* Filter */}
        <div className="flex items-center space-x-2">
          <Filter size={20} className="text-gray-600" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="all">All</option>
            <option value="call">Call</option>
            <option value="text">Text</option>
            <option value="video">Video</option>
            <option value="meetup">Meetup</option>
          </select>
        </div>
      </div>

      {/* Timeline Entries */}
      <div className="space-y-4">
        {filteredEntries.map((entry) => (
          <div key={entry.id} className="flex items-center space-x-4 bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            {/* Icon */}
            <div className={`p-2 rounded-full ${getIconBg(entry.type)} flex-shrink-0`}>
              {getIcon(entry.type)}
            </div>
            
            {/* Content */}
            <div className="flex-grow">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{entry.title}</h3>
                <p className="text-sm text-gray-500">{entry.date}</p>
              </div>
            </div>
          </div>
        ))}
        
        {filteredEntries.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No timeline entries yet. Start interacting with friends to see them here!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Timeline;
