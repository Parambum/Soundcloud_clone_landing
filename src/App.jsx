import React, { useState, useEffect } from 'react';
import {
  Search,
  Headphones,
  Bell,
  User,
  Upload,
  Play,
  Pause,
} from 'lucide-react';

const App = () => {
  const [bannerIndex, setBannerIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const banners = [
    {
      background: 'https://placehold.co/1920x600/f57c00/ffffff?text=Discover+new+music',
      text: 'Discover new music from artists around the world.',
      buttonText: 'Start listening',
    },
    {
      background: 'https://placehold.co/1920x600/1e88e5/ffffff?text=Upload+and+share',
      text: 'Upload your sounds and share with the world.',
      buttonText: 'Upload now',
    },
    {
      background: 'https://placehold.co/1920x600/d81b60/ffffff?text=Create+your+playlist',
      text: 'Build your perfect playlist for every mood.',
      buttonText: 'Create a playlist',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setBannerIndex((prevIndex) => (prevIndex + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const trendingTracks = [
    {
      id: 1,
      title: 'Alejandro',
      artist: 'Lady Gaga',
      artwork: 'https://images-na.ssl-images-amazon.com/images/I/71OUNuYMeNL._AC_SL1400_.jpg',
    },
    {
      id: 2,
      title: 'Sunflower',
      artist: 'Post Malone',
      artwork: 'https://th.bing.com/th/id/OIP.4hpjcU_nRJC5FYqi8GTlhgHaHa?w=179&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
    },
    {
      id: 3,
      title: 'Rock That Body',
      artist: 'Black Eyed Peas',
      artwork: 'https://th.bing.com/th/id/OIP.NQlRiBYvRd3DGWA42Kk0hQHaHa?w=163&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
    },
    {
      id: 4,
      title: 'Give Me Everything Tonight',
      artist: 'Pitbull ft. Ne-Yo',
      artwork: 'https://th.bing.com/th/id/OIP.mAOTWJuvM1Jp-Ixv2Y3UPgHaHa?w=175&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
    },
    {
      id: 5,
      title: 'Memories (Feat. Kid Cudi)',
      artist: 'David Guetta',
      artwork: 'https://th.bing.com/th/id/OIP.jSOncW8j73ihrww9zK9FnQHaHa?w=193&h=193&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
    },
    {
      id: 6,
      title: 'Beauty and a Beat',
      artist: 'Justin Beiber',
      artwork: 'https://th.bing.com/th/id/OIP.MMUm2mpF8dbw4zI90fVgOAHaHa?w=163&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
    },
    {
      id: 7,
      title: 'Vanished',
      artist: 'Crystal Castles',
      artwork: 'https://th.bing.com/th/id/OIP.Klt501q47FuRqcYpEOxprgAAAA?w=169&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
    },
    {
      id: 8,
      title: 'Love Potions',
      artist: 'Bj Lips',
      artwork: 'https://th.bing.com/th/id/OIP.17Na5L73Ab9OfJWX_HA8YQHaHa?w=185&h=185&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
    },
  ];

  const featuredTrack = {
    title: 'Dusk Till Dawn',
    artist: 'Zayn ft. Sia',
    artwork: 'https://th.bing.com/th/id/OIP.g1zS10VD5iCit5q6xAubTgHaHa?w=170&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="app-container">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');

          :root {
            --primary-orange: #ff5500;
            --background-dark: #333;
            --text-light: #fff;
            --text-dark: #000;
            --border-gray: #ccc;
            --card-bg: #fff;
            --shadow-light: rgba(0, 0, 0, 0.1);
          }

          * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
          }

          body {
            font-family: 'Inter', sans-serif;
            background-color: #f2f2f2;
            color: var(--text-dark);
          }

          .app-container {
            min-height: 100vh;
            display: flex;
            flex-direction: column;
          }

          .header {
            background-color: var(--background-dark);
            color: var(--text-light);
            padding: 1rem 2rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }

          .header .logo {
            font-size: 1.5rem;
            font-weight: 700;
            color: var(--text-light);
            text-decoration: none;
            margin-right: 1rem;
          }

          .header .nav-links {
            display: flex;
            gap: 1.5rem;
            align-items: center;
          }

          .header .nav-links a {
            color: var(--text-light);
            text-decoration: none;
            font-weight: 600;
            transition: color 0.2s ease-in-out;
          }

          .header .nav-links a:hover {
            color: var(--primary-orange);
          }

          .header .search-bar {
            flex-grow: 1;
            margin: 0 2rem;
            display: flex;
            align-items: center;
            background-color: #555;
            border-radius: 4px;
            padding: 0.5rem;
          }

          .header .search-bar input {
            background: none;
            border: none;
            color: var(--text-light);
            width: 100%;
            padding: 0.25rem 0.5rem;
            outline: none;
          }

          .header .search-bar input::placeholder {
            color: #aaa;
          }

          .header .user-actions {
            display: flex;
            align-items: center;
            gap: 1rem;
          }

          .header .user-actions button {
            background: none;
            border: none;
            color: var(--text-light);
            cursor: pointer;
            padding: 0.5rem;
            transition: color 0.2s ease-in-out;
          }

          .header .user-actions button:hover {
            color: var(--primary-orange);
          }

          .hero {
            position: relative;
            height: 500px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            color: var(--text-light);
            text-align: center;
            transition: background-image 0.5s ease-in-out;
            background-size: cover;
            background-position: center;
            border-radius: 0 0 8px 8px;
            overflow: hidden;
            box-shadow: 0 4px 10px var(--shadow-light);
          }

          .hero::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.4);
            z-index: 1;
          }

          .hero-content {
            position: relative;
            z-index: 2;
            max-width: 600px;
            padding: 2rem;
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
            align-items: center;
          }

          .hero h1 {
            font-size: 3rem;
            font-weight: 700;
            margin-bottom: 1rem;
          }

          .hero p {
            font-size: 1.25rem;
            line-height: 1.5;
            margin-bottom: 2rem;
          }

          .hero .cta-button {
            background-color: var(--primary-orange);
            color: var(--text-light);
            border: none;
            padding: 1rem 2rem;
            font-size: 1rem;
            font-weight: 700;
            border-radius: 2rem;
            cursor: pointer;
            transition: background-color 0.2s ease-in-out;
          }

          .hero .cta-button:hover {
            background-color: #e54d00;
          }

          .trending {
            padding: 4rem 2rem;
            max-width: 1200px;
            margin: 0 auto;
          }

          .trending h2 {
            font-size: 2rem;
            font-weight: 700;
            margin-bottom: 2rem;
            text-align: center;
          }

          .trending-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 2rem;
            justify-items: center;
          }

          .track-card {
            background-color: var(--card-bg);
            border-radius: 8px;
            box-shadow: 0 2px 5px var(--shadow-light);
            text-align: center;
            overflow: hidden;
            transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
            width: 100%;
          }

          .track-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 5px 15px var(--shadow-light);
          }

          .track-card .artwork {
            width: 100%;
            height: 200px;
            display: block;
          }

          .track-card .info {
            padding: 1rem;
          }

          .track-card .track-title {
            font-size: 1.1rem;
            font-weight: 600;
            margin-bottom: 0.5rem;
          }

          .track-card .artist-name {
            font-size: 0.9rem;
            color: #666;
          }
          
          .featured-track {
            padding: 4rem 2rem;
            max-width: 1200px;
            margin: 0 auto;
            text-align: center;
          }

          .featured-track h2 {
            font-size: 2rem;
            font-weight: 700;
            margin-bottom: 2rem;
          }

          .featured-card {
            background: linear-gradient(135deg, #444, #222);
            color: var(--text-light);
            border-radius: 12px;
            padding: 2rem;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 1.5rem;
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
            max-width: 600px;
            margin: 0 auto;
          }
          
          .featured-card .artwork {
            width: 250px;
            height: 250px;
            border-radius: 8px;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
          }

          .featured-card .info {
            text-align: center;
          }

          .featured-card .track-title {
            font-size: 1.5rem;
            font-weight: 700;
            margin-bottom: 0.5rem;
          }

          .featured-card .artist-name {
            font-size: 1.1rem;
            color: #ccc;
          }
          
          .featured-card .play-button {
            background-color: var(--primary-orange);
            color: var(--text-light);
            border: none;
            width: 60px;
            height: 60px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
            transition: background-color 0.2s ease-in-out, transform 0.2s ease-in-out;
          }

          .featured-card .play-button:hover {
            background-color: #e54d00;
            transform: scale(1.05);
          }
          
          .visualizer {
            display: flex;
            align-items: flex-end;
            gap: 4px;
            height: 50px;
          }

          .visualizer .bar {
            width: 8px;
            background-color: var(--primary-orange);
            border-radius: 2px;
            transform-origin: bottom;
            animation: none;
          }

          .is-playing .visualizer .bar {
            animation: animate-bar 0.6s infinite ease-in-out alternate;
          }
          
          .is-playing .visualizer .bar:nth-child(2) { animation-delay: -0.5s; }
          .is-playing .visualizer .bar:nth-child(3) { animation-delay: -0.4s; }
          .is-playing .visualizer .bar:nth-child(4) { animation-delay: -0.2s; }
          .is-playing .visualizer .bar:nth-child(5) { animation-delay: -0.1s; }
          .is-playing .visualizer .bar:nth-child(6) { animation-delay: -0.3s; }
          .is-playing .visualizer .bar:nth-child(7) { animation-delay: -0.2s; }
          .is-playing .visualizer .bar:nth-child(8) { animation-delay: -0.5s; }

          @keyframes animate-bar {
            0% { transform: scaleY(0.2); }
            100% { transform: scaleY(1); }
          }
          
          .footer {
            background-color: #222;
            color: #999;
            padding: 2rem;
            text-align: center;
            margin-top: auto;
          }

          .footer-links {
            display: flex;
            justify-content: center;
            gap: 2rem;
            margin-bottom: 1rem;
            flex-wrap: wrap;
          }

          .footer-links a {
            color: #999;
            text-decoration: none;
            transition: color 0.2s ease-in-out;
          }

          .footer-links a:hover {
            color: var(--primary-orange);
          }

          @media (max-width: 768px) {
            .header {
              flex-wrap: wrap;
              padding: 1rem;
            }

            .header .logo,
            .header .user-actions {
              order: 1;
            }

            .header .search-bar {
              order: 3;
              width: 100%;
              margin-top: 1rem;
            }

            .header .nav-links {
              order: 2;
              gap: 1rem;
              margin-left: auto;
            }

            .hero h1 {
              font-size: 2rem;
            }

            .hero p {
              font-size: 1rem;
            }

            .trending {
              padding: 2rem 1rem;
            }
            
            .featured-card {
              padding: 1rem;
            }

            .featured-card .artwork {
              width: 200px;
              height: 200px;
            }

            .featured-card .track-title {
              font-size: 1.25rem;
            }
          }
        `}
      </style>

      <header className="header">
        <a href="#" className="logo">SOUNDCLOUD</a>
        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#">Feed</a>
        </div>
        <div className="search-bar">
          <Search size={20} color="#aaa" />
          <input type="text" placeholder="Search for artists, tracks, podcasts..." />
        </div>
        <div className="user-actions">
          <button title="Upload">
            <Upload size={20} />
          </button>
          <button title="Notifications">
            <Bell size={20} />
          </button>
          <button title="Profile">
            <User size={20} />
          </button>
        </div>
      </header>

      <section className="hero" style={{ backgroundImage: `url(${banners[bannerIndex].background})` }}>
        <div className="hero-content">
          <h1>{banners[bannerIndex].text}</h1>
          <button className="cta-button">{banners[bannerIndex].buttonText}</button>
        </div>
      </section>

      <section className="trending">
        <h2>Hear what’s trending for free in the SoundCloud community</h2>
        <div className="trending-grid">
          {trendingTracks.map((track) => (
            <div key={track.id} className="track-card">
              <img src={track.artwork} alt={track.title} className="artwork" />
              <div className="info">
                <div className="track-title">{track.title}</div>
                <div className="artist-name">{track.artist}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="featured-track">
        <h2>Now playing on SoundCloud</h2>
        <div className="featured-card">
          <img src={featuredTrack.artwork} alt={featuredTrack.title} className="artwork" />
          <div className="info">
            <div className="track-title">{featuredTrack.title}</div>
            <div className="artist-name">{featuredTrack.artist}</div>
          </div>
          <button onClick={handlePlayPause} className="play-button">
            {isPlaying ? <Pause size={30} fill="white" /> : <Play size={30} fill="white" />}
          </button>
          {isPlaying && (
            <div className="visualizer">
              <div className="bar"></div>
              <div className="bar"></div>
              <div className="bar"></div>
              <div className="bar"></div>
              <div className="bar"></div>
              <div className="bar"></div>
              <div className="bar"></div>
              <div className="bar"></div>
            </div>
          )}
        </div>
      </section>

      <footer className="footer">
        <div className="footer-links">
          <a href="#">About Us</a>
          <a href="#">Contact</a>
          <a href="#">Legal</a>
          <a href="#">Privacy</a>
        </div>
        <p>&copy; 2023 SoundCloud Clone</p>
      </footer>
    </div>
  );
};

export default App;
