import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Users, AlertCircle, CheckCircle, Phone } from 'lucide-react';
import friendsData from '../friends.json';

const Home = () => {
  const [friends, setFriends] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading delay
    const timer = setTimeout(() => {
      setFriends(friendsData);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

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

  const totalFriends = friends.length;
  const onTrackCount = friends.filter(f => f.status === 'on-track').length;
  const needAttentionCount = friends.filter(f => f.status === 'overdue' || f.status === 'almost due').length;
  const interactionsThisMonth = 37; // Fixed mock data

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="px-6 py-8 max-w-7xl mx-auto">
      {/* Banner Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Friends to keep close in your life
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Never lose touch with the people who matter most
        </p>
        <button className="bg-purple-600 text-white px-6 py-3 rounded-lg flex items-center space-x-2 mx-auto hover:bg-purple-700 transition-colors">
          <Plus size={20} />
          <span>Add a Friend</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <Users className="text-purple-600" size={24} />
            <span className="text-2xl font-bold text-gray-900">{totalFriends}</span>
          </div>
          <p className="text-gray-600">Total Friends</p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <CheckCircle className="text-green-600" size={24} />
            <span className="text-2xl font-bold text-gray-900">{onTrackCount}</span>
          </div>
          <p className="text-gray-600">On Track</p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <AlertCircle className="text-yellow-600" size={24} />
            <span className="text-2xl font-bold text-gray-900">{needAttentionCount}</span>
          </div>
          <p className="text-gray-600">Need Attention</p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <Phone className="text-blue-600" size={24} />
            <span className="text-2xl font-bold text-gray-900">{interactionsThisMonth}</span>
          </div>
          <p className="text-gray-600">Interactions This Month</p>
        </div>
      </div>

      {/* Your Friends Section */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Friends</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {friends.map((friend) => (
            <Link
              key={friend.id}
              to={`/friend/${friend.id}`}
              className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex flex-col items-center text-center">
                <img
                  src={friend.picture}
                  alt={friend.name}
                  className="w-20 h-20 rounded-full mb-4 object-cover"
                />
                <h3 className="font-semibold text-gray-900 mb-1">{friend.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{friend.days_since_contact} days ago</p>
                
                <div className="flex flex-wrap gap-1 mb-3 justify-center">
                  {friend.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(friend.status)}`}>
                  {getStatusText(friend.status)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
// Home page component
