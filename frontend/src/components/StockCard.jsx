import React, { useState, useRef } from 'react'; // Import React library and hooks (useState for state management, useRef for referencing DOM elements)
import { Star, TrendingUp, TrendingDown, Eye, Loader2 } from 'lucide-react'; // Import icons from the lucide-react library for UI design
import html2canvas from 'html2canvas'; // Import html2canvas to take screenshots of the chart for AI analysis
import axios from 'axios'; // Import axios for making HTTP requests to the backend
import StockChart from './StockChart'; // Import the child component that renders the actual stock chart
import { API_URL } from '../config'; // Import the base backend API URL from a configuration file

// Define the StockCard component, accepting 'stock' data, 'isWatchlisted' boolean, and 'onToggleWatchlist' function as props
const StockCard = ({ stock, isWatchlisted, onToggleWatchlist }) => {
  // state variable to hold the AI analysis text, initially null
  const [analysis, setAnalysis] = useState(null);
  // state variable to track if the AI vision analysis is currently loading
  const [loadingVision, setLoadingVision] = useState(false);
  // Create a reference to the chart's DOM element so we can capture it later
  const chartRef = useRef(null);

  // Check if current price is greater than or equal to the previous price to determine trend
  const isIncreasing = stock.currentPrice >= stock.previousPrice;
  // Set the color: green for increasing (success), red for decreasing (danger)
  const priceColor = isIncreasing ? 'var(--success-color)' : 'var(--danger-color)';

  // Function to handle the click event for the "Analyze Chart" button
  const handleVisualAnalysis = async () => {
    // If analysis already exists, clear it (toggle off) and exit function
    if (analysis) {
       setAnalysis(null);
       return;
    }
    
    // If the chart DOM reference is not found, exit safely
    if (!chartRef.current) return;
    
    // Set loading state to true so UI can show a spinner
    setLoadingVision(true);
    try {
      // 1. Capture the chart as a base64 image (screenshotting the component)
      const canvas = await html2canvas(chartRef.current, { backgroundColor: null });
      // Convert the canvas data to a PNG data URL
      const base64Image = canvas.toDataURL("image/png");

      // 2. Send image to backend proxy API using axios POST request
      const { data } = await axios.post(`${API_URL}/ai/vision`, { image: base64Image });
      // Save the received answer into the state
      setAnalysis(data.answer);
    } catch (error) {
      // Log any errors that happen during the request to the console
      console.error("Error analyzing chart:", error);
      // Set a friendly fallback message if the API fails
      setAnalysis("Sorry, I could not analyze the chart at this moment.");
    } finally {
      // After everything is done (success or error), stop the loading spinner
      setLoadingVision(false);
    }
  };

  // The JSX block that renders the component UI
  return (
    // Main container card styled with a glassmorphism effect
    <div className="glass-panel animate-fade-in stock-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px', position: 'relative' }}>
      {/* Watchlist toggle button in the top right corner */}
      <button 
        onClick={() => onToggleWatchlist(stock.symbol)} // Call parent function when clicked
        style={{ 
          position: 'absolute', top: '15px', right: '15px', // Position absolute for top right
          background: 'none', border: 'none', cursor: 'pointer', // Remove default button styles
          color: isWatchlisted ? '#fbbf24' : 'var(--glass-border)' // Change color if it's on watchlist
        }}
      >
        {/* Render a Star icon, filled if watchlisted, empty if not */}
        <Star fill={isWatchlisted ? '#fbbf24' : 'none'} size={24} />
      </button>

      {/* Stock Symbol Container */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        {/* Display the stock symbol (e.g., AAPL) in bold */}
        <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 'bold' }}>{stock.symbol}</h2>
      </div>
      {/* Display the full company name below the symbol */}
      <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.9rem' }}>{stock.name}</p>
      
      {/* Price and AI button row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '10px', justifyContent: 'space-between' }}>
        {/* Container for the price and trend icon */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {/* Render the current price formatted to 2 decimal places. Also adds a flash animation class when price updates. */}
          <h3 className={stock.flash ? `flash-${stock.flash}` : ''} style={{ margin: 0, fontSize: '2rem', color: priceColor, transition: 'color 0.3s' }}>
            ${stock.currentPrice.toFixed(2)}
          </h3>
          {/* Conditionally render the UP or DOWN arrow icon based on the price trend */}
          {isIncreasing ? <TrendingUp color={priceColor} size={24} /> : <TrendingDown color={priceColor} size={24} />}
        </div>
        
        {/* AI Analyze Button */}
        <button 
          onClick={handleVisualAnalysis} // Trigger visual analysis on click
          style={{
            // Dynamic styling based on whether an analysis is currently open
            background: analysis ? 'var(--accent-color)' : 'rgba(59, 130, 246, 0.1)',
            color: analysis ? 'white' : 'var(--accent-color)',
            border: `1px solid ${analysis ? 'var(--accent-color)' : 'var(--glass-border)'}`,
            padding: '8px 12px',
            borderRadius: '8px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.8rem',
            fontWeight: '600',
            transition: 'all 0.2s ease'
          }}
          title="AI Visual Chart Analysis" // Tooltip text
        >
          {/* Show a spinning loader if waiting for API, else show an Eye icon */}
          {loadingVision ? <Loader2 size={16} className="animate-spin" /> : <Eye size={16} />}
          {/* Dynamic text based on current state */}
          {analysis ? 'Close Analysis' : 'Analyze Chart'}
        </button>
      </div>
      
      {/* Render the StockChart component and wrap it in the ref so we can capture screenshots of it */}
      <div ref={chartRef}>
        <StockChart symbol={stock.symbol} isIncreasing={isIncreasing} />
      </div>

      {/* Conditionally render the Analysis text box if the 'analysis' state has data */}
      {analysis && (
        // Container for AI analysis text
        <div className="animate-fade-in" style={{ 
          marginTop: '15px', 
          padding: '16px', 
          background: 'var(--input-bg)', 
          borderRadius: '12px',
          border: '1px solid var(--glass-border)',
          fontSize: '0.9rem',
          color: 'var(--text-color)',
          lineHeight: '1.6'
        }}>
          {/* Header row inside the analysis box */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', color: 'var(--accent-color)' }}>
            <Eye size={18} />
            <strong style={{ textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.05em' }}>AI Visual Analysis</strong>
          </div>
          {/* Display the actual text returned from the AI API */}
          {analysis}
        </div>
      )}
    </div>
  );
};

// Export the component so it can be used in other files
export default StockCard;
