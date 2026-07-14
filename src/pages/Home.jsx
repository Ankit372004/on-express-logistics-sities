import React, { useState, useEffect } from 'react';
import axios from 'axios';
import HeroTracking from '../components/HeroTracking';
import TrackingResult from '../components/TrackingResult';
import SkeletonLoader from '../components/SkeletonLoader';
import NotFound from './NotFound';
import FAQ from '../components/FAQ';
import SupportCards from '../components/SupportCards';
import './Home.css';

const Home = () => {
  const [activeTab, setActiveTab] = useState('AWB');
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [result, setResult] = useState(null);
  const [searchedQuery, setSearchedQuery] = useState('');

  const handleSearch = async (query) => {
    setLoading(true);
    setSearched(true);
    setResult(null);
    setSearchedQuery(query);

    try {
      // Fetch all shipments and filter locally to avoid json-server hyphen tokenization issues
      const response = await axios.get('http://localhost:5000/shipments');
      const data = response.data;
      
      if (data && data.length > 0) {
        // Find exact match across AWB, Order ID, or Ref No
        const match = data.find(s => 
          s.trackingNumber.toLowerCase() === query.toLowerCase() ||
          s.orderNumber.toLowerCase() === query.toLowerCase() ||
          s.referenceNumber.toLowerCase() === query.toLowerCase()
        );
        setResult(match || null);
      } else {
        setResult(null);
      }
    } catch (err) {
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSearched(false);
    setResult(null);
    setSearchedQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="home-page">
      <HeroTracking
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onSearch={handleSearch}
        loading={loading}
      />

      <main className="home-main-content">
        {loading && <SkeletonLoader />}
        
        {!loading && searched && result && (
          <TrackingResult data={result} />
        )}

        {!loading && searched && !result && (
          <NotFound searchedQuery={searchedQuery} onReset={handleReset} />
        )}
      </main>

      <FAQ />
      <SupportCards />
    </div>
  );
};

export default Home;
