import React, { useEffect, useState } from 'react';
import '../components/buttons.css';
import { Link } from 'react-router-dom'; // Import Link from React Router
import supabase from '../supabaseClient';

export default function Home() {
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch data from Supabase table 'businesses'
  useEffect(() => {
    const fetchBusinesses = async () => {
      const { data, error } = await supabase
        .from('businesses')
        .select('*');

      if (error) {
        console.error('Error fetching businesses:', error);
      } else {
        setBusinesses(data);
      }
      setLoading(false);
    };

    fetchBusinesses();
  }, []);

  const features = [
    {
      title: 'Place Orders',
      description: 'Easily place and manage your orders with a few clicks.',
      icon: '🛒',
      route: '/place-orders', // Add a route for each feature
    },
    {
      title: 'Manage Inventory',
      description: 'Keep track of your stock levels and update items efficiently.',
      icon: '📦',
      route: '/manage-inventory',
    },
    {
      title: 'Sell',
      description: 'Manage your sales process and monitor performance.',
      icon: '💰',
      route: '/sell',
    },
    {
      title: 'Manage Employees',
      description: 'Organize and manage your team effectively.',
      icon: '👥',
      route: '/manage-employees', // Add route for managing employees
    },
  ];

  return (
    <>
      <div className="container my-5">
        <h1 className="text-center mb-4">Feature Dashboard</h1>
        <div className="row">
          {features.map((feature, index) => (
            <div className="col-md-6 mb-4" key={index}>
              <div className="card text-center h-100">
                <div className="card-body">
                  <h5 className="card-title">
                    {feature.icon} {feature.title}
                  </h5>
                  <p className="card-text">{feature.description}</p>
                  {/* Use Link to redirect to the appropriate page */}
                  <Link to={feature.route} className="btn btn-primary">
                    Go to {feature.title}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Displaying businesses from Supabase */}
        <h2 className="text-center mb-4">Businesses</h2>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="row">
            {businesses.map((business) => (
              <div className="col-md-4 mb-4" key={business.business_id}>
                <div className="card text-center h-100">
                  <div className="card-body">
                    <h5 className="card-title">{business.business_name}</h5>
                    <p className="card-text">Owned by: {business.owner_id}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
