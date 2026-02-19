import React, { useState } from 'react';
import { Play, Music, Volume2 } from 'lucide-react';
import UserNavbar from './Usernavbar';
import UserSidebar from './usersidebar';
import '../cssonly/wellnessrecommendations.css';

const WellnessRecommendations = () => {
  const [activeTab, setActiveTab] = useState('wellness');

  // YouTube Videos about Pregnancy & Childbirth
  const youtubeVideos = [
    {
      id: 1,
      title: 'Preparing for Childbirth',
      category: 'Childbirth',
      duration: '12:45',
      thumbnail: 'https://th.bing.com/th/id/OIP.MOqKRMhSdY04CCmXDvEcWAHaE8?w=287&h=191&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
      embedId: 'https://youtu.be/Q6213lkGvyc?si=GsTLPqB51IdM5nER',
      description: 'Learn essential techniques to prepare for a healthy childbirth'
    },
    {
      id: 2,
      title: 'Pregnancy Yoga & Stretches',
      category: 'Exercise',
      duration: '18:30',
      thumbnail: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=300&h=200&fit=crop',
      embedId: 'dQw4w9WgXcQ',
      description: 'Safe yoga and stretching exercises for pregnant mothers'
    },
    {
      id: 3,
      title: 'Understanding Labor Pain',
      category: 'Childbirth',
      duration: '14:20',
      thumbnail: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=300&h=200&fit=crop',
      embedId: 'dQw4w9WgXcQ',
      description: 'What to expect during labor and pain management options'
    },
    {
      id: 4,
      title: 'Nutrition During Pregnancy',
      category: 'Nutrition',
      duration: '10:15',
      thumbnail: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&h=200&fit=crop',
      embedId: 'dQw4w9WgXcQ',
      description: 'Essential nutrients and healthy eating guidelines for expectant mothers'
    },
    {
      id: 5,
      title: 'Breathing Techniques for Labor',
      category: 'Childbirth',
      duration: '11:00',
      thumbnail: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=200&fit=crop',
      embedId: 'dQw4w9WgXcQ',
      description: 'Learn powerful breathing techniques to help during labor'
    },
    {
      id: 6,
      title: 'Partner Support During Pregnancy',
      category: 'Support',
      duration: '13:50',
      thumbnail: 'https://images.unsplash.com/photo-1516627145497-ae6968895b2f?w=300&h=200&fit=crop',
      embedId: 'dQw4w9WgXcQ',
      description: 'How partners can support and help during pregnancy and childbirth'
    },
    {
      id: 7,
      title: 'Postpartum Recovery Guide',
      category: 'Recovery',
      duration: '16:45',
      thumbnail: 'https://images.unsplash.com/photo-1527121414693-2b3e71b262f1?w=300&h=200&fit=crop',
      embedId: 'dQw4w9WgXcQ',
      description: 'What to expect after birth and tips for healthy recovery'
    },
    {
      id: 8,
      title: 'Stress Management in Pregnancy',
      category: 'Mental Health',
      duration: '9:30',
      thumbnail: 'https://images.unsplash.com/photo-1544716278-ca5e3af4abd8?w=300&h=200&fit=crop',
      embedId: 'dQw4w9WgXcQ',
      description: 'Techniques to manage stress and anxiety during pregnancy'
    }
  ];

  // Soothing Music for Relaxation
  const soothingMusic = [
    {
      id: 1,
      title: 'Whale Sounds in Ocean',
      artist: 'Nature Sounds',
      duration: '30:00',
      thumbnail: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop',
      genre: 'Nature',
      playUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?controls=1'
    },
    {
      id: 2,
      title: 'Peaceful Piano - Relaxation Music',
      artist: 'Calm Piano',
      duration: '45:00',
      thumbnail: 'https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=300&h=300&fit=crop',
      genre: 'Classical',
      playUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?controls=1'
    },
    {
      id: 3,
      title: 'Ambient Nature Sounds',
      artist: 'Zen Sound',
      duration: '60:00',
      thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
      genre: 'Ambient',
      playUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?controls=1'
    },
    {
      id: 4,
      title: 'Meditation Music - Inner Peace',
      artist: 'Meditation Waves',
      duration: '40:00',
      thumbnail: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=300&h=300&fit=crop',
      genre: 'Meditation',
      playUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?controls=1'
    },
    {
      id: 5,
      title: 'Sleep Music - Baby Dreams',
      artist: 'Lullaby Collection',
      duration: '50:00',
      thumbnail: 'https://images.unsplash.com/photo-1489415049961-44d7f6d8f3d8?w=300&h=300&fit=crop',
      genre: 'Lullaby',
      playUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?controls=1'
    },
    {
      id: 6,
      title: 'Forest Rain Sounds',
      artist: 'Earth Sounds',
      duration: '35:00',
      thumbnail: 'https://images.unsplash.com/photo-1557672172-298e090d0f80?w=300&h=300&fit=crop',
      genre: 'Nature',
      playUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?controls=1'
    },
    {
      id: 7,
      title: 'Soft Jazz & Relaxation',
      artist: 'Jazz Lounge',
      duration: '55:00',
      thumbnail: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop',
      genre: 'Jazz',
      playUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?controls=1'
    },
    {
      id: 8,
      title: 'Zen Garden - Meditation',
      artist: 'Peaceful Mind',
      duration: '48:00',
      thumbnail: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&h=300&fit=crop',
      genre: 'Meditation',
      playUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?controls=1'
    }
  ];

  return (
    <div className="wellness-recommendations-page">
      <UserNavbar />
      <div className="wellness-container">
        <UserSidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab}
        />
        
        <main className="wellness-main">
          {/* Page Header */}
          <div className="wellness-header">
            <div className="wellness-header-content">
              <h1>Wellness & Relaxation</h1>
              <p>Explore calming content to support your pregnancy journey</p>
            </div>
          </div>

          <div className="wellness-content">
            {/* YouTube Videos Section */}
            <section className="wellness-section videos-section">
              <div className="section-header">
                <div className="section-title">
                  <Play className="section-icon" size={28} />
                  <h2>Educational Videos for Pregnancy & Childbirth</h2>
                </div>
                <p className="section-description">Learn from experts about pregnancy, labor, and childbirth preparation</p>
              </div>

              <div className="videos-scroll-container">
                <div className="videos-grid">
                  {youtubeVideos.map((video) => (
                    <div key={video.id} className="video-card">
                      <a 
                        href={`https://www.youtube.com/watch?v=${video.embedId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="video-thumbnail-link"
                      >
                        <div className="video-thumbnail">
                          <img src={video.thumbnail} alt={video.title} />
                          <div className="video-overlay">
                            <Play className="play-icon" fill="white" />
                          </div>
                        </div>
                      </a>
                      <div className="video-info">
                        <span className="video-category">{video.category}</span>
                        <h3 className="video-title">{video.title}</h3>
                        <p className="video-description">{video.description}</p>
                        <span className="video-duration">⏱️ {video.duration}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Soothing Music Section */}
            <section className="wellness-section music-section">
              <div className="section-header">
                <div className="section-title">
                  <Music className="section-icon" size={28} />
                  <h2>Soothing Music for Relaxation</h2>
                </div>
                <p className="section-description">Listen to calming and relaxing music to ease stress and promote wellness</p>
              </div>

              <div className="music-scroll-container">
                <div className="music-grid">
                  {soothingMusic.map((music) => (
                    <div key={music.id} className="music-card">
                      <a 
                        href={music.playUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="music-thumbnail-link"
                      >
                        <div className="music-thumbnail">
                          <img src={music.thumbnail} alt={music.title} />
                          <div className="music-overlay">
                            <Volume2 className="music-icon" fill="white" />
                          </div>
                        </div>
                      </a>
                      <div className="music-info">
                        <span className="music-genre">{music.genre}</span>
                        <h3 className="music-title">{music.title}</h3>
                        <p className="music-artist">by {music.artist}</p>
                        <span className="music-duration">⏱️ {music.duration}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Tips Section */}
            <section className="wellness-tips-section">
              <h2>Tips for Using These Resources</h2>
              <div className="tips-grid">
                <div className="tip-card">
                  <div className="tip-number">1</div>
                  <h4>Educational Videos</h4>
                  <p>Watch videos during your free time to learn about pregnancy stages, labor techniques, and postpartum care. Take notes on topics that resonate with you.</p>
                </div>
                <div className="tip-card">
                  <div className="tip-number">2</div>
                  <h4>Musical Relaxation</h4>
                  <p>Listen to soothing music during meditation, yoga, or before bedtime. These can help reduce stress and improve sleep quality during pregnancy.</p>
                </div>
                <div className="tip-card">
                  <div className="tip-number">3</div>
                  <h4>Regular Practice</h4>
                  <p>Create a routine of relaxation. Dedicate 15-30 minutes daily for music or meditation to enhance your overall wellness.</p>
                </div>
                <div className="tip-card">
                  <div className="tip-number">4</div>
                  <h4>Share with Partner</h4>
                  <p>Watch educational videos with your partner or family to help them understand the pregnancy journey and how they can support you.</p>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default WellnessRecommendations;
