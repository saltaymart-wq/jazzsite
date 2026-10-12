"use client";

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';

const App = dynamic(() => import('../App'), { 
  ssr: false,
  loading: () => (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#FFF8F8', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      fontFamily: 'sans-serif'
    }}>
      <style>{`
        @keyframes custom-spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes custom-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: .5; }
        }
      `}</style>
      <div style={{ 
        width: '64px', 
        height: '64px', 
        borderRadius: '50%', 
        border: '4px solid rgba(132, 20, 45, 0.2)', 
        borderTopColor: '#84142D', 
        animation: 'custom-spin 1s linear infinite',
        marginBottom: '16px'
      }}></div>
      <span style={{ 
        color: '#84142D', 
        fontWeight: 'bold', 
        fontSize: '14px',
        animation: 'custom-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
      }}>
        Loading System...
      </span>
    </div>
  )
});

export default function Home() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  useEffect(() => {
    // Check if secret query param or session storage unlocks the site
    if (typeof window !== 'undefined') {
      const searchParams = new URLSearchParams(window.location.search);
      if (
        searchParams.get('admin') === 'saqib' ||
        searchParams.get('unlock') === 'true' ||
        searchParams.get('access') === 'true' ||
        searchParams.get('secret') === 'saqib'
      ) {
        sessionStorage.setItem('saqib_site_unlocked', 'true');
        setIsUnlocked(true);
      } else if (searchParams.get('lock') === 'true') {
        sessionStorage.removeItem('saqib_site_unlocked');
        setIsUnlocked(false);
      } else if (sessionStorage.getItem('saqib_site_unlocked') === 'true') {
        setIsUnlocked(true);
      }
    }
  }, []);

  const handleSecretClick = () => {
    const next = clickCount + 1;
    if (next >= 5) {
      sessionStorage.setItem('saqib_site_unlocked', 'true');
      setIsUnlocked(true);
      setClickCount(0);
    } else {
      setClickCount(next);
    }
  };

  // If unlocked via secret key or 5 clicks on 404, show real application
  if (isUnlocked) {
    return <App />;
  }

  // Otherwise, show the 404 System Error screen requested by the user
  return (
    <div className="system-error-wrapper">
      <style jsx global>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Segoe UI', Arial, sans-serif;
        }

        .system-error-wrapper {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #0f0f0f, #1a1a1a);
          padding: 20px;
        }

        .error-box {
          text-align: center;
          background: #111;
          padding: 60px 40px;
          border-radius: 16px;
          border: 3px solid #ff1a1a;
          box-shadow: 0 0 30px rgba(255, 26, 26, 0.4);
          max-width: 600px;
          width: 100%;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 30px rgba(255, 26, 26, 0.4); }
          50% { box-shadow: 0 0 50px rgba(0, 255, 0, 0.5); }
        }

        .error-code {
          font-size: 100px;
          font-weight: 900;
          color: #ff1a1a;
          letter-spacing: 5px;
          text-shadow: 0 0 20px #ff1a1a;
          user-select: none;
          cursor: pointer;
        }

        .error-title {
          font-size: 28px;
          color: #00ff00;
          margin: 10px 0 25px;
          font-weight: 700;
          text-shadow: 0 0 10px #00ff00;
        }

        .error-msg {
          font-size: 18px;
          color: #ccc;
          line-height: 1.8;
          margin-bottom: 15px;
        }

        .contact {
          display: inline-block;
          margin-top: 20px;
          padding: 14px 35px;
          background: #00ff00;
          color: #000;
          font-weight: bold;
          font-size: 18px;
          text-decoration: none;
          border-radius: 50px;
          border: 2px solid #00ff00;
          transition: 0.3s;
          box-shadow: 0 0 20px rgba(0, 255, 0, 0.6);
        }

        .contact:hover {
          background: #ff1a1a;
          color: #fff;
          border-color: #ff1a1a;
          box-shadow: 0 0 30px rgba(255, 26, 26, 0.8);
          transform: scale(1.05);
        }

        .name {
          color: #00ff00;
          font-weight: bold;
          text-shadow: 0 0 8px #00ff00;
        }

        @media (max-width: 500px) {
          .error-code { font-size: 70px; }
          .error-title { font-size: 22px; }
          .error-msg { font-size: 15px; }
          .error-box { padding: 40px 20px; }
        }
      `}</style>

      <div className="error-box">
        <div className="error-code" onClick={handleSecretClick} title="404">404</div>
        <div className="error-title">⚠ SYSTEM ERROR ⚠</div>

        <p className="error-msg">Application Not Found Here</p>
        <p className="error-msg">Please Contact Admin</p>

        <a href="mailto:saqib@example.com" className="contact">
          📧 Contact Mr Saqib
        </a>
      </div>
    </div>
  );
}
