// src/BusinessDetails.js
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom"; // Import useParams hook
import supabase from "../supabaseClient";

const BusinessDetails = () => {
  const { businessID } = useParams(); // Extract the businessID from the URL params
  const [business, setBusiness] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBusinessData = async () => {
      const { data, error } = await supabase
        .from("businesses")
        .select("*")
        .eq("business_id", businessID) // Use the businessID from the URL to fetch the specific business
        .single();

      if (error) {
        setError(error.message);
        setLoading(false);
      } else {
        setBusiness(data);
        setLoading(false);
      }
    };

    fetchBusinessData();
  }, [businessID]); // Fetch data whenever the businessID changes

  if (loading) {
    return <div className="text-center">Loading...</div>;
  }

  if (error) {
    return <div className="text-center text-danger">Error: {error}</div>;
  }

  return (
    <div className="container mt-5">
      <h1>Business Details</h1>
      {business ? (
        <div className="card">
          <div className="card-header">
            <h3>{business.business_name}</h3>
          </div>
          <div className="card-body">
            <p>
              <strong>Slogan:</strong>{" "}
              {business.slogan || "No slogan available"}
            </p>
            <p>
              <strong>Owner:</strong> {business.owner_name || "Not Available"}
            </p>
            <p>
              <strong>Contact:</strong> {business.contact || "Not Available"}
            </p>
            <p>
              <strong>Email:</strong>{" "}
              {business.business_email || "Not Available"}
            </p>
            <p>
              <strong>Address:</strong> {business.address || "Not Available"}
            </p>
            <p>
              <strong>Created At:</strong>{" "}
              {new Date(business.created_at).toLocaleString()}
            </p>
          </div>
          <div className="card-footer text-muted">
            Business ID: {business.business_id}
          </div>
        </div>
      ) : (
        <p>No business data available</p>
      )}
    </div>
  );
};

export default BusinessDetails;
