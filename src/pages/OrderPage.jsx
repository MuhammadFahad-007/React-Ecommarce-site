import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaCalendar, FaMapMarkerAlt, FaUsers, FaCheckCircle } from 'react-icons/fa';
import { toast } from 'react-toastify';

const OrderPage = () => {
  const { id } = useParams();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [orderData, setOrderData] = useState({
    tickets: 1,
    email: currentUser?.email || '',
    specialRequests: ''
  });

  // Mock event data
  const mockEvents = {
    1: {
      id: 1,
      title: "Tech Conference 2024",
      date: "2024-06-15",
      location: "San Francisco, CA",
      price: 299,
      capacity: 500,
      registered: 320
    },
    2: {
      id: 2,
      title: "Music Festival",
      date: "2024-07-20",
      location: "Austin, TX",
      price: 150,
      capacity: 10000,
      registered: 8500
    }
  };

  useEffect(() => {
    const foundEvent = mockEvents[id];
    if (foundEvent) {
      setEvent(foundEvent);
    }
  }, [id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setOrderData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast.success('Booking confirmed successfully!');
      toast.info('Confirmation email has been sent to your inbox');
      
      // Navigate to dashboard after successful booking
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    } catch (error) {
      toast.error('Failed to process booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!event) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Event not found</h2>
        <button 
          onClick={() => navigate('/')}
          className="text-blue-600 hover:text-blue-800"
        >
          ← Back to events
        </button>
      </div>
    );
  }

  const totalPrice = event.price * orderData.tickets;

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Complete Your Booking</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Event Details</h2>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-gray-700">
                <FaCalendar className="mr-3 text-blue-500" />
                <span className="font-medium">Date:</span>
                <span className="ml-2">{new Date(event.date).toDateString()}</span>
              </div>
              
              <div className="flex items-center text-gray-700">
                <FaMapMarkerAlt className="mr-3 text-red-500" />
                <span className="font-medium">Location:</span>
                <span className="ml-2">{event.location}</span>
              </div>
              
              <div className="flex items-center text-gray-700">
                <FaUsers className="mr-3 text-green-500" />
                <span className="font-medium">Price per ticket:</span>
                <span className="ml-2 font-bold">${event.price}</span>
              </div>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-700 mb-2">Number of Tickets</label>
                <select
                  name="tickets"
                  value={orderData.tickets}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {[1, 2, 3, 4, 5].map(num => (
                    <option key={num} value={num}>{num} ticket{num > 1 ? 's' : ''}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-gray-700 mb-2">Email for Confirmation</label>
                <input
                  type="email"
                  name="email"
                  value={orderData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your email"
                />
              </div>
              
              <div>
                <label className="block text-gray-700 mb-2">Special Requests (Optional)</label>
                <textarea
                  name="specialRequests"
                  value={orderData.specialRequests}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Any dietary restrictions, accessibility needs, etc."
                />
              </div>
              
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 font-semibold"
              >
                {loading ? 'Processing...' : 'Confirm Booking'}
              </button>
            </form>
          </div>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-yellow-800">
              <strong>Note:</strong> You will receive a confirmation email within 24 hours. 
              All bookings are subject to availability.
            </p>
          </div>
        </div>
        
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-lg p-6 sticky top-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Order Summary</h2>
            
            <div className="space-y-3 mb-4">
              <div className="flex justify-between">
                <span className="text-gray-600">{event.title}</span>
                <span className="font-semibold">${event.price} × {orderData.tickets}</span>
              </div>
              
              <div className="flex justify-between border-t pt-3">
                <span className="font-bold text-lg">Total</span>
                <span className="font-bold text-lg text-blue-600">${totalPrice}</span>
              </div>
            </div>
            
            <div className="bg-blue-50 rounded-lg p-4 mb-4">
              <div className="flex items-center text-blue-700 mb-2">
                <FaCheckCircle className="mr-2" />
                <span className="font-semibold">What's Included</span>
              </div>
              <ul className="text-sm text-blue-600 space-y-1">
                <li>• Full event access</li>
                <li>• Digital confirmation</li>
                <li>• 24/7 support</li>
                <li>• Flexible cancellation</li>
              </ul>
            </div>
            
            <div className="text-sm text-gray-500">
              <p>By completing this booking, you agree to our Terms of Service and Privacy Policy.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderPage;