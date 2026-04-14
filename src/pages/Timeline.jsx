import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Video, Filter } from 'lucide-react';

const Timeline = () => {
  const [timelineEntries, setTimelineEntries] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock timeline data
    const mockData = [
      {
        id: 1,
        date: '2025-01-15',
        type: 'call',
        title: 'Call with Alex Johnson',
        friendId: 1
      },
      {
        id: 2,
        date: '2025-01-14',
        type: 'text',
        title: 'Text with Sarah Williams',
        friendId: 2
      },
      {
        id: 3,
        date: '2025-01-13',
        type: 'video',
        title: 'Video with Mike Chen',
        friendId: 3
      },
      {
        id: 4,
        date: '2025-01-12',
        type: 'call',
        title: 'Call with Emma Davis',
        friendId: 4
      },
      {
        id: 5,
        date: '2025-01-11',
        type: 'text',
        title: 'Text with James Wilson',
        friendId: 5
      },
      {
        id: 6,
        date: '2025-01-10',
        type: 'video',
        title: 'Video with Olivia Martinez',
        friendId: 6
      }
    ];

    setTimeout(() => {
      setTimelineEntries(mockData);
      setLoading(false);
    }, 1000);
  }, []);

  const getIcon = (type) => {
    switch (type) {
      case 'call':
        return <Phone size={20} className="text-blue-600" />;
      case 'text':
        return <MessageCircle size={20} className="text-green-600" />;
      case 'video':
        return <Video size={20} className="text-purple-600" />;
      default:
        return null;
    }
  };

  const getIconBg = (type) => {
    switch (type) {
      case 'call':
        return 'bg-blue-100';
      case 'text':
        return 'bg-green-100';
      case 'video':
        return 'bg-purple-100';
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
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="all">All</option>
            <option value="call">Call</option>
            <option value="text">Text</option>
            <option value="video">Video</option>
          </select>
        </div>
      </div>

      {/* Timeline Entries */}
      <div className="space-y-6">
        {filteredEntries.map((entry) => (
          <div key={entry.id} className="flex items-start space-x-4">
            {/* Icon */}
            <div className={`p-3 rounded-full ${getIconBg(entry.type)} flex-shrink-0`}>
              {getIcon(entry.type)}
            </div>
            
            {/* Content */}
            <div className="flex-grow">
              <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{entry.title}</h3>
                  <span className="text-sm text-gray-500">{entry.date}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {filteredEntries.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No timeline entries found for the selected filter.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Timeline;
// Timeline and Stats pages
