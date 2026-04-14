// Timeline utility functions for managing timeline entries
let timelineEntries = [];

export const getTimelineEntries = () => {
  return [...timelineEntries];
};

export const addTimelineEntry = (type, friendName) => {
  const newEntry = {
    id: timelineEntries.length + 1,
    date: new Date().toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    }),
    type: type,
    title: `${type.charAt(0).toUpperCase() + type.slice(1)} with ${friendName}`,
    friendId: null
  };
  
  timelineEntries.unshift(newEntry);
  return newEntry;
};

export const getInteractionStats = () => {
  const stats = {
    call: 0,
    text: 0,
    video: 0,
    meetup: 0
  };
  
  timelineEntries.forEach(entry => {
    if (stats[entry.type] !== undefined) {
      stats[entry.type]++;
    }
  });
  
  return [
    { name: 'Call', value: stats.call, color: '#3B82F6' },
    { name: 'Text', value: stats.text, color: '#10B981' },
    { name: 'Video', value: stats.video, color: '#8B5CF6' },
    { name: 'Meetup', value: stats.meetup, color: '#F59E0B' }
  ];
};
