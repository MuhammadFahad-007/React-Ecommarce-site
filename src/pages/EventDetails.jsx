import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaCalendar, FaMapMarkerAlt, FaUsers, FaTag, FaArrowLeft } from 'react-icons/fa';
import { toast } from 'react-toastify';

const EventDetails = () => {
  const { id } = useParams();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock event data - in production, fetch from API
  const mockEvents = {
    1: {
      id: 1,
      title: "Tech Conference 2024",
      description: "Join us for the most anticipated technology conference of the year! This event brings together industry leaders, innovators, and enthusiasts to discuss the latest trends in technology, AI, cybersecurity, and digital transformation. Features keynote speeches, panel discussions, workshops, and networking opportunities.",
      longDescription: "The Tech Conference 2024 is designed to provide valuable insights into the future of technology. Attendees will have the opportunity to learn from industry experts, participate in hands-on workshops, and network with professionals from various sectors. The conference will cover topics such as artificial intelligence, blockchain, cloud computing, cybersecurity, and digital marketing.",
      date: "2024-06-15",
      time: "9:00 AM - 6:00 PM",
      location: "Moscone Center, San Francisco, CA",
      price: 299,
      capacity: 500,
      registered: 320,
      category: "Technology",
      organizer: "Tech Innovators Inc.",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    2: {
      id: 2,
      title: "Music Festival",
      description: "Experience 3 days of incredible music with international artists across multiple stages.",
      longDescription: "This annual music festival brings together artists from around the world for an unforgettable weekend of music, art, and culture. With multiple stages featuring different genres, food trucks, art installations, and camping options.",
      date: "2024-07-20",
      time: "12:00 PM - 11:00 PM",
      location: "Zilker Park, Austin, TX",
      price: 150,
      capacity: 10000,
      registered: 8500,
      category: "Music",
      organizer: "Live Entertainment Group",
      image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    }
  };

  useEffect(() => {
    setTimeout(() => {
      const foundEvent = mockEvents[id];
      if (foundEvent) {
        setEvent(foundEvent);
      }
      setLoading(false);
    }, 500);
  }, [id]);

  const handleBookNow = () => {
    if (!currentUser) {
      toast.info('Please login to book events');
      navigate('/login');
      return;
    }
    navigate(`/order/${id}`);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Event not found</h2>
        <Link to="/" className="text-blue-600 hover:text-blue-800">
          ← Back to events
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <Link to="/" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6">
        <FaArrowLeft className="mr-2" />
        Back to events
      </Link>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="md:flex">
          <div className="md:w-2/3">
            <div className="h-96 md:h-auto">
              <img 
                src={event.image} 
                alt={event.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          <div className="md:w-1/3 p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">{event.title}</h1>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-center text-gray-600">
                <FaCalendar className="mr-3 text-blue-500" />
                <div>
                  <p className="font-semibold">{new Date(event.date).toDateString()}</p>
                  <p className="text-sm">{event.time}</p>
                </div>
              </div>
              
              <div className="flex items-center text-gray-600">
                <FaMapMarkerAlt className="mr-3 text-red-500" />
                <div>
                  <p className="font-semibold">Location</p>
                  <p className="text-sm">{event.location}</p>
                </div>
              </div>
              
              <div className="flex items-center text-gray-600">
                <FaUsers className="mr-3 text-green-500" />
                <div>
                  <p className="font-semibold">Availability</p>
                  <p className="text-sm">{event.capacity - event.registered} spots left out of {event.capacity}</p>
                </div>
              </div>
              
              <div className="flex items-center text-gray-600">
                <FaTag className="mr-3 text-purple-500" />
                <div>
                  <p className="font-semibold">Category</p>
                  <p className="text-sm">{event.category}</p>
                </div>
              </div>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Price</h3>
              <div className="text-3xl font-bold text-blue-600">${event.price}</div>
              <p className="text-sm text-gray-500">per person</p>
            </div>
            
            <button
              onClick={handleBookNow}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors text-lg font-semibold"
            >
              Book Now
            </button>
            
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-500">
                {currentUser ? "You're logged in and ready to book!" : "Login required to book this event"}
              </p>
            </div>
          </div>
        </div>
        
        <div className="p-8 border-t">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">About This Event</h2>
          <p className="text-gray-700 mb-6">{event.longDescription}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">What's Included</h3>
              <ul className="list-disc pl-5 text-gray-700 space-y-1">
                <li>Access to all conference sessions</li>
                <li>Networking opportunities</li>
                <li>Workshop materials</li>
                <li>Lunch and refreshments</li>
                <li>Digital certificate of attendance</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Organizer</h3>
              <p className="text-gray-700 mb-2">{event.organizer}</p>
              <p className="text-sm text-gray-500">Contact: events@organizer.com</p>
              <p className="text-sm text-gray-500">Phone: (555) 123-4567</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;