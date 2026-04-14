import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Phone, MessageCircle, Video, Clock, Archive, Trash2, Edit } from 'lucide-react';
import friendsData from '../friends.json';

const FriendDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const friend = friendsData.find(f => f.id === parseInt(id));

  useEffect(() => {
    if (!friend) {
      navigate('/');
    }
  }, [friend, navigate]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'overdue':
        return 'bg-red-100 text-red-800';
      case 'almost due':
        return 'bg-yellow-100 text-yellow-800';
      case 'on-track':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'overdue':
        return 'Overdue';
      case 'almost due':
        return 'Almost Due';
      case 'on-track':
        return 'On-Track';
      default:
        return 'Unknown';
    }
  };

  const handleInteraction = (type) => {
    setToastMessage(`${type.charAt(0).toUpperCase() + type.slice(1)} with ${friend.name} added to timeline!`);
    setShowToast(true);
    
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  if (!friend) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="px-6 py-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Friend Info Card */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <div className="flex flex-col items-center text-center">
              <img
                src={friend.picture}
                alt={friend.name}
                className="w-24 h-24 rounded-full mb-4 object-cover"
              />
              <h2 className="text-xl font-bold text-gray-900 mb-2">{friend.name}</h2>
              <span className={`px-3 py-1 rounded-full text-sm font-medium mb-4 ${getStatusColor(friend.status)}`}>
                {getStatusText(friend.status)}
              </span>
              
              <div className="flex flex-wrap gap-1 mb-4 justify-center">
                {friend.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              <p className="text-gray-600 mb-4">{friend.bio}</p>
              <p className="text-gray-500 text-sm mb-6">{friend.email}</p>
              
              {/* Action Buttons */}
              <div className="flex flex-col space-y-2 w-full">
                <button className="flex items-center justify-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                  <Clock size={16} />
                  <span>Snooze 2 Weeks</span>
                </button>
                <button className="flex items-center justify-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                  <Archive size={16} />
                  <span>Archive</span>
                </button>
                <button className="flex items-center justify-center space-x-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors">
                  <Trash2 size={16} />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
              <h3 className="text-sm text-gray-600 mb-1">Days Since Contact</h3>
              <p className="text-2xl font-bold text-gray-900">{friend.days_since_contact}</p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
              <h3 className="text-sm text-gray-600 mb-1">Goal (in days)</h3>
              <p className="text-2xl font-bold text-gray-900">{friend.goal}</p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
              <h3 className="text-sm text-gray-600 mb-1">Next Due Date</h3>
              <p className="text-lg font-bold text-gray-900">{friend.next_due_date}</p>
            </div>
          </div>

          {/* Relationship Goal Card */}
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Relationship Goal</h3>
              <button className="flex items-center space-x-1 px-3 py-1 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors">
                <Edit size={16} />
                <span>Edit</span>
              </button>
            </div>
            <p className="text-gray-600">
              Contact {friend.name} every <span className="font-semibold">{friend.goal} days</span>
            </p>
          </div>

          {/* Quick Check-In Card */}
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Check-In</h3>
            <div className="grid grid-cols-3 gap-4">
              <button
                onClick={() => handleInteraction('call')}
                className="flex flex-col items-center space-y-2 p-4 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors"
              >
                <Phone size={24} />
                <span className="text-sm font-medium">Call</span>
              </button>
              <button
                onClick={() => handleInteraction('text')}
                className="flex flex-col items-center space-y-2 p-4 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors"
              >
                <MessageCircle size={24} />
                <span className="text-sm font-medium">Text</span>
              </button>
              <button
                onClick={() => handleInteraction('video')}
                className="flex flex-col items-center space-y-2 p-4 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors"
              >
                <Video size={24} />
                <span className="text-sm font-medium">Video</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50">
          {toastMessage}
        </div>
      )}
    </div>
  );
};

export default FriendDetails;
// Friend details page
