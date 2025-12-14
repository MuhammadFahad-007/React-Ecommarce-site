import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import EventCard from '../components/EventCard';
import { FaSearch, FaFilter } from 'react-icons/fa';
import { toast } from 'react-toastify';

const Home = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const { currentUser } = useAuth();

  // Mock API data - in production, replace with real API
  const mockEvents = [
    {
      id: 1,
      title: "Tech Conference 2024",
      description: "Annual technology conference featuring top industry speakers",
      date: "2024-06-15",
      location: "San Francisco, CA",
      price: 299,
      capacity: 500,
      registered: 320,
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      title: "Music Festival",
      description: "3-day music festival with international artists",
      date: "2024-07-20",
      location: "Austin, TX",
      price: 150,
      capacity: 10000,
      registered: 8500,
      image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      title: "Startup Pitch Competition",
      description: "Pitch your startup to top investors",
      date: "2024-05-10",
      location: "New York, NY",
      price: 0,
      capacity: 200,
      registered: 150,
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 4,
      title: "Cooking Masterclass",
      description: "Learn from Michelin-star chefs",
      date: "2024-08-05",
      location: "Chicago, IL",
      price: 199,
      capacity: 50,
      registered: 35,
      image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 5,
      title: "Yoga Retreat",
      description: "Weekend wellness retreat in the mountains",
      date: "2024-09-15",
      location: "Denver, CO",
      price: 399,
      capacity: 100,
      registered: 80,
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 6,
      title: "AI & ML Workshop",
      description: "Hands-on workshop on AI and Machine Learning",
      date: "2024-06-30",
      location: "Seattle, WA",
      price: 249,
      capacity: 100,
      registered: 90,
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setEvents(mockEvents);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredEvents = events.filter(event =>
    event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Discover Amazing Events
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Join thousands of participants in our curated selection of conferences, 
          workshops, and entertainment events
        </p>
      </div>

      {currentUser && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
          <p className="text-blue-700">
            Welcome back, {currentUser.email}! Check out the latest events.
          </p>
        </div>
      )}

      <div className="flex flex-col md:flex-row justify-between items-center mb-8 space-y-4 md:space-y-0">
        <div className="relative w-full md:w-96">
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search events or locations..."
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-2 px-4 py-2 border rounded-lg hover:bg-gray-50">
            <FaFilter />
            <span>Filter</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredEvents.map(event => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>

      {filteredEvents.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No events found matching your search</p>
        </div>
      )}
    </div>
  );
};

export default Home;