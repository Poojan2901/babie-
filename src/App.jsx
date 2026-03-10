import React, { useState, useEffect, useRef } from 'react';
import './App.css';

const NICKNAMES = ["Half girlfriend", "Kajukatli", "Kira", "Mommy", "Strawberry"];

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [currentNick, setCurrentNick] = useState(0);
  const [siteEntered, setSiteEntered] = useState(false); // Track if they passed the intro gate

  // Cycle through nicknames
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentNick((prev) => (prev + 1) % NICKNAMES.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // Handle scrolling to sections
  const scrollTo = (id) => {
    setActiveTab(id);
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
  };

  if (!siteEntered) {
    return <WelcomeGate onEnter={() => setSiteEntered(true)} />;
  }

  return (
    <div className="app-container">
      <nav>
        <a className={activeTab === 'home' ? 'active' : ''} onClick={() => scrollTo('home')}>Home</a>
        <a className={activeTab === 'story' ? 'active' : ''} onClick={() => scrollTo('story')}>Our Story</a>
        <a className={activeTab === 'photos' ? 'active' : ''} onClick={() => scrollTo('photos')}>Memories</a>
        <a className={activeTab === 'game' ? 'active' : ''} onClick={() => scrollTo('game')}>Know Me?</a>
        <a className={activeTab === 'meter' ? 'active' : ''} onClick={() => scrollTo('meter')}>Love Meter</a>
        <a className={activeTab === 'more-games' ? 'active' : ''} onClick={() => scrollTo('more-games')}>More Games!</a>
        <a className={activeTab === 'envelopes' ? 'active' : ''} onClick={() => scrollTo('envelopes')}>Letters</a>
        <a className={activeTab === 'bucket' ? 'active' : ''} onClick={() => scrollTo('bucket')}>Bucket List</a>
        <a className={activeTab === 'vault' ? 'active' : ''} onClick={() => scrollTo('vault')}>Vault</a>
        <a className={activeTab === 'flirt' ? 'active' : ''} onClick={() => scrollTo('flirt')}>Cards</a>
        <a className={activeTab === 'spicy' ? 'active' : ''} onClick={() => scrollTo('spicy')}>Spicy</a>
      </nav>

      {/* Floating Music Player */}
      <BackgroundMusic />

      {/* Hero Section */}
      <section id="home">
        <div className="hero-content glass-card floating-element">
          <h2 className="subtitle">To my beautiful</h2>
          <h1><span className="nickname-cycler">{NICKNAMES[currentNick]}</span></h1>
          <h1 className="title-glow">Krishi ❤️</h1>
          <p className="subtitle" style={{ marginTop: '20px', lineHeight: '1.6' }}>
            Distance might be keeping us apart geographically, but you're constantly running through my mind.
            I made this just to remind you how much you mean to me.
          </p>
          <button className="btn" onClick={() => scrollTo('story')}>Scroll down, cutie</button>
        </div>
      </section>

      {/* Timeline Section */}
      <section id="story">
        <h2 className="title-glow" style={{ fontSize: '3rem', marginBottom: '10px' }}>Our History</h2>
        <p className="subtitle">From strangers to my favorite person.</p>

        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-content glass-card">
              <div className="timeline-date">Chapter 1: Palanpur</div>
              <h3>The School Days</h3>
              <p>We were literally classmates, breathing the same air, walking the same halls... yet we were never really close. If only younger me knew what he was missing out on!</p>
            </div>
            <div className="timeline-dot"></div>
            <div className="timeline-content" style={{ background: 'transparent', border: 'none', boxShadow: 'none' }}></div>
          </div>

          <div className="timeline-item">
            <div className="timeline-content glass-card">
              <div className="timeline-date">Chapter 2: Vapi & Gandhinagar</div>
              <h3>College & Distance</h3>
              <p>You moved to Vapi, I moved to Gandhinagar. Miles apart, busy with college life. But distance was just setting the stage for what was about to happen next.</p>
            </div>
            <div className="timeline-dot"></div>
            <div className="timeline-content" style={{ background: 'transparent', border: 'none', boxShadow: 'none' }}></div>
          </div>

          <div className="timeline-item">
            <div className="timeline-content glass-card">
              <div className="timeline-date">Chapter 3: Ahmedabad & Beyond</div>
              <h3>When everything changed</h3>
              <p>I moved to Ahmedabad for my job, and somewhere along the way... we became close. Like, <i>very</i> close. Suddenly, my days aren't complete without talking to my Kajukatli.</p>
            </div>
            <div className="timeline-dot"></div>
            <div className="timeline-content" style={{ background: 'transparent', border: 'none', boxShadow: 'none' }}></div>
          </div>
        </div>
      </section>

      {/* Photo Memory Section */}
      <section id="photos">
        <PhotoGallery />
      </section>

      {/* Quiz Section */}
      <section id="game">
        <QuizGame />
      </section>

      {/* Love Meter Section */}
      <section id="meter">
        <LoveMeter />
      </section>

      {/* More Games Section */}
      <section id="more-games">
        <h2 className="title-glow" style={{ fontSize: '3rem', marginBottom: '10px' }}>Fun Zone</h2>
        <p className="subtitle" style={{ marginBottom: '40px' }}>Because I love playing games with you (the fun kind).</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', width: '100%', alignItems: 'center' }}>
          <MemoryGame />
          <ScratchCardGame />
          <ComplimentGenerator />
        </div>
      </section>

      {/* Envelopes & Open When Section */}
      <section id="envelopes">
        <EnvelopeWall />
      </section>

      {/* Bucket List Section */}
      <section id="bucket">
        <BucketList />
      </section>

      {/* Secret Vault Section */}
      <section id="vault">
        <SecretVault />
      </section>

      {/* Flirty Cards Section */}
      <section id="flirt">
        <h2 className="title-glow" style={{ fontSize: '3rem', marginBottom: '10px' }}>Pick a Card</h2>
        <p className="subtitle">Tap to reveal some secret truths about you & me.</p>

        <div className="cards-grid">
          <FlipCard front="Tap me, Mommy 😉" back="Are you a camera? Because every time I look at you, I smile." />
          <FlipCard front="Truth about Palanpur" back="I'm actually mad at my younger self for not matching your vibe earlier. We lost so much time!" />
          <FlipCard front="Are you WiFi?" back="Because I'm definitely feeling a strong connection even from Ahmedabad to Vapi." />
          <FlipCard front="My daily routine" back="Wake up, think about my Strawberry, work, think about you again, sleep." />
        </div>
      </section>

      {/* Spicy Dares Section */}
      <section id="spicy">
        <SpicyGame />
      </section>

      {/* Grand Finale Section */}
      <section id="finale" style={{ minHeight: '60vh' }}>
        <GrandFinale />
      </section>

      <footer style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
        <p>Built with ❤️ just for you.</p>
      </footer>
    </div>
  );
}

// Mini Quiz Component
function QuizGame() {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const questions = [
    {
      q: "Where did our timeline technically begin, even though we ignored each other?",
      options: ["Ahmedabad", "Palanpur", "Vapi", "Gandhinagar"],
      ans: 1
    },
    {
      q: "What happened when distance tried to separate us?",
      options: ["We forgot each other", "We became absolute besties and dangerously close", "Nothing happened", "We just played Ludo"],
      ans: 1
    },
    {
      q: "Which nickname do I love using to tease you the most?",
      options: ["Kira", "Half-Girlfriend", "Strawberry", "All of them because you're mine"],
      ans: 3
    }
  ];

  const handleAnswer = (index) => {
    if (index === questions[step].ans) {
      setScore(score + 1);
    }

    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setFinished(true);
    }
  };

  const reset = () => {
    setStep(0);
    setScore(0);
    setFinished(false);
  };

  return (
    <div className="glass-card" style={{ maxWidth: '700px' }}>
      <h2 className="title-glow" style={{ fontSize: '2.5rem', marginBottom: '20px' }}>The Krishi Quiz</h2>

      {!finished ? (
        <div>
          <h3 style={{ marginBottom: '20px', fontWeight: '400' }}>Question {step + 1} of {questions.length}</h3>
          <p style={{ fontSize: '1.2rem', marginBottom: '20px' }}>{questions[step].q}</p>

          <div className="quiz-options">
            {questions[step].options.map((opt, i) => (
              <div key={i} className="quiz-option" onClick={() => handleAnswer(i)}>
                {opt}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div style={{ animation: 'fadeIn 0.5s' }}>
          <h3 style={{ fontSize: '2rem', marginBottom: '20px' }}>
            {score === questions.length ? "Perfect Score! You really are my Half Girlfriend 💍" : "You missed something! But I still love you ❤️"}
          </h3>
          <p className="subtitle">You scored {score} out of {questions.length}.</p>
          <button className="btn" onClick={reset}>Play Again</button>
        </div>
      )}
    </div>
  );
}

// Flip Card Component
function FlipCard({ front, back }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className={`flip-card ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped(!flipped)}>
      <div className="flip-card-inner">
        <div className="flip-card-front">
          {front}
        </div>
        <div className="flip-card-back">
          {back}
        </div>
      </div>
    </div>
  );
}

// Photo Gallery Component
function PhotoGallery() {
  const [currentPhoto, setCurrentPhoto] = useState(0);
  // Add your image paths here (e.g., from public folder or URLs)
  // For local files, place them in the public/photos folder and use '/photos/filename.jpeg'
  const photos = [
    '/photos/Photo1.jpeg',
    '/photos/Photo2.jpeg',
    '/photos/Photo3.jpeg'
  ];

  // Auto-play the slideshow
  useEffect(() => {
    if (photos.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentPhoto((prev) => (prev + 1) % photos.length);
    }, 4000); // changes every 4 seconds
    return () => clearInterval(interval);
  }, [photos.length]);

  const nextPhoto = () => setCurrentPhoto((prev) => (prev + 1) % photos.length);
  const prevPhoto = () => setCurrentPhoto((prev) => (prev - 1 + photos.length) % photos.length);

  // If no photos are added yet, show a placeholder
  if (photos.length === 0) {
    return (
      <div className="glass-card" style={{ maxWidth: '800px', width: '100%' }}>
        <h2 className="title-glow" style={{ fontSize: '3rem', marginBottom: '20px' }}>Our Memories</h2>
        <div className="slideshow-container" style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '4/3', /* Locks the aspect ratio so all photos look uniform */
          overflow: 'hidden',
          borderRadius: '16px',
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '1px solid var(--glass-border)'
        }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', textAlign: 'center', padding: '20px' }}>
            (Add photos to the 'public/photos' folder and update the names in App.jsx to see them here!)
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card" style={{ maxWidth: '800px', width: '100%' }}>
      <h2 className="title-glow" style={{ fontSize: '3rem', marginBottom: '20px' }}>Our Memories</h2>
      <p className="subtitle" style={{ marginBottom: '30px' }}>Every moment with you is my favorite.</p>

      <div className="slideshow-container" style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '4/3', /* Forces all images into this aspect ratio container */
        overflow: 'hidden',
        borderRadius: '16px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
        background: '#0a0005'
      }}>
        {photos.map((photo, index) => (
          <img
            key={index}
            src={photo}
            alt={`Memory ${index + 1}`}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover', /* This is the magic that makes any sized image fill the box perfectly without stretching */
              opacity: index === currentPhoto ? 1 : 0,
              transition: 'opacity 1s ease-in-out',
              zIndex: index === currentPhoto ? 1 : 0
            }}
          />
        ))}

        {/* Navigation Arrows */}
        {photos.length > 1 && (
          <>
            <button
              onClick={prevPhoto}
              style={{
                position: 'absolute',
                top: '50%',
                left: '20px',
                transform: 'translateY(-50%)',
                background: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(5px)',
                border: 'none',
                color: 'white',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                fontSize: '1.5rem',
                cursor: 'pointer',
                zIndex: 10,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'background 0.3s'
              }}
              onMouseEnter={(e) => e.target.style.background = 'var(--primary)'}
              onMouseLeave={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.2)'}
            >
              ❮
            </button>
            <button
              onClick={nextPhoto}
              style={{
                position: 'absolute',
                top: '50%',
                right: '20px',
                transform: 'translateY(-50%)',
                background: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(5px)',
                border: 'none',
                color: 'white',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                fontSize: '1.5rem',
                cursor: 'pointer',
                zIndex: 10,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'background 0.3s'
              }}
              onMouseEnter={(e) => e.target.style.background = 'var(--primary)'}
              onMouseLeave={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.2)'}
            >
              ❯
            </button>
          </>
        )}

        {/* Dots */}
        <div style={{
          position: 'absolute',
          bottom: '20px',
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          gap: '10px',
          zIndex: 10
        }}>
          {photos.map((_, index) => (
            <div
              key={index}
              onClick={() => setCurrentPhoto(index)}
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                background: index === currentPhoto ? 'var(--primary)' : 'rgba(255,255,255,0.5)',
                cursor: 'pointer',
                transition: 'background 0.3s, transform 0.3s',
                transform: index === currentPhoto ? 'scale(1.2)' : 'scale(1)'
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// Spicy Game Component
function SpicyGame() {
  const [currentPrompt, setCurrentPrompt] = useState(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [mode, setMode] = useState('both'); // 'truth', 'dare', or 'both'

  const truths = [
    "What was your exact first impression of me?",
    "What is one thing I do that gives you butterflys?",
    "If you could teleport anywhere with me right now, where would we go?",
    "What was the moment you realized we were more than just friends?",
    "What's your favorite physical feature of mine?",
    "What is the most embarrassing thing you've ever done?",
    "If we were stuck in an elevator for 24 hours, what would we do?",
    "What is a secret talent or quirk of mine that you love?",
    "Tell me about a exotic dream you had ever had",
    "What is one thing you're too shy to ask me to do?"
  ];

  const dares = [
    "Send me your most recent photo where you think you look cute.",
    "Call me right now and sing me the chorus of a love song.",
    "Change my contact name in your phone to something embarrassing and send a screenshot.",
    "Text me a pickup line that you think would actually work on me.",
    "Describe what our perfect date night would look like.",
    "Send me a voice note saying 'I miss you' in the most dramatic way possible.",
    "Let me pick your outfit for the next time we meet.",
    "Tell me a secret you've never told anyone else before.",
    "Send me a screenshot of your search history right now.",
    "Write a short, flirty poem about me and send it."
  ];

  const generatePrompt = (type) => {
    setIsSpinning(true);
    setCurrentPrompt(null);

    // Simulate thinking/spinning animation
    setTimeout(() => {
      let promptText = "";
      let prefix = "";

      if (type === 'truth') {
        promptText = truths[Math.floor(Math.random() * truths.length)];
        prefix = "Truth: ";
      } else if (type === 'dare') {
        promptText = dares[Math.floor(Math.random() * dares.length)];
        prefix = "Dare: ";
      } else {
        // Randomly pick truth or dare
        if (Math.random() > 0.5) {
          promptText = truths[Math.floor(Math.random() * truths.length)];
          prefix = "Truth: ";
        } else {
          promptText = dares[Math.floor(Math.random() * dares.length)];
          prefix = "Dare: ";
        }
      }

      setCurrentPrompt({ prefix, text: promptText, type: prefix.includes("Truth") ? 'truth' : 'dare' });
      setIsSpinning(false);
    }, 800);
  };

  return (
    <div className="glass-card" style={{ maxWidth: '700px', width: '100%', borderColor: 'rgba(255, 77, 109, 0.3)' }}>
      <h2 className="title-glow" style={{ fontSize: '3rem', marginBottom: '10px' }}>Spicy Roulette</h2>
      <p className="subtitle" style={{ marginBottom: '30px' }}>Let's turn the heat up. You have to be completely honest!</p>

      <div className="mode-selector" style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginBottom: '30px' }}>
        <button
          className={`btn-outline ${mode === 'truth' ? 'active-spicy' : ''}`}
          onClick={() => setMode('truth')}
          style={{ margin: 0, padding: '8px 20px', borderRadius: '30px', fontSize: '0.9rem' }}
        >
          Only Truths
        </button>
        <button
          className={`btn-outline ${mode === 'both' ? 'active-spicy' : ''}`}
          onClick={() => setMode('both')}
          style={{ margin: 0, padding: '8px 20px', borderRadius: '30px', fontSize: '0.9rem' }}
        >
          Surprise Me
        </button>
        <button
          className={`btn-outline ${mode === 'dare' ? 'active-spicy' : ''}`}
          onClick={() => setMode('dare')}
          style={{ margin: 0, padding: '8px 20px', borderRadius: '30px', fontSize: '0.9rem' }}
        >
          Only Dares
        </button>
      </div>

      <div
        className="prompt-display"
        style={{
          minHeight: '150px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(10, 0, 5, 0.4)',
          borderRadius: '16px',
          padding: '20px',
          border: '1px solid var(--glass-border)',
          marginBottom: '30px'
        }}
      >
        {isSpinning ? (
          <div className="spinner" style={{ color: 'var(--primary)', fontSize: '1.5rem', animation: 'pulse 1s infinite' }}>
            Thinking of something spicy... 🔥
          </div>
        ) : currentPrompt ? (
          <div style={{ animation: 'fadeIn 0.5s', padding: '10px' }}>
            <h3 style={{
              color: currentPrompt.type === 'truth' ? '#ff9e00' : '#ff0a54',
              marginBottom: '10px',
              fontSize: '1.5rem'
            }}>
              {currentPrompt.prefix}
            </h3>
            <p style={{ fontSize: '1.3rem', lineHeight: '1.5' }}>{currentPrompt.text}</p>
          </div>
        ) : (
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>Press the button to reveal your fate...</p>
        )}
      </div>

      <button
        className="btn"
        onClick={() => generatePrompt(mode)}
        disabled={isSpinning}
        style={{
          width: '100%',
          maxWidth: '300px',
          background: 'linear-gradient(45deg, #ff0a54, #ff477e)',
          fontSize: '1.2rem',
          padding: '15px 30px',
          boxShadow: '0 0 20px rgba(255, 10, 84, 0.4)'
        }}
      >
        {isSpinning ? "Wait..." : currentPrompt ? "Give me another one" : "Start Playing"}
      </button>

      <style>{`
        .active-spicy {
          background: var(--primary) !important;
          color: white !important;
        }
        @keyframes pulse {
          0% { opacity: 0.5; transform: scale(0.98); }
          50% { opacity: 1; transform: scale(1.02); }
          100% { opacity: 0.5; transform: scale(0.98); }
        }
      `}</style>
    </div>
  );
}

// Love Meter Component
function LoveMeter() {
  const [calculating, setCalculating] = useState(false);
  const [result, setResult] = useState(null);
  const [name1, setName1] = useState("Krishi");
  const [name2, setName2] = useState("Me");

  const calculateLove = () => {
    setCalculating(true);
    setResult(null);

    // Fake calculating delay for effect
    setTimeout(() => {
      // It's rigged to always be 100% or very close, but let's make it fun
      const score = Math.floor(Math.random() * 5) + 95; // 95 to 99
      const perfect = name1.toLowerCase() === 'krishi' && (name2.toLowerCase() === 'me' || name2.toLowerCase() === 'yash'); // Change 'yash' to your actual name if you wish

      setResult({
        score: perfect ? 100 : score,
        message: perfect ? "Soulmates! Built for each other. 💍" : "Dangerously compatible! ❤️‍🔥"
      });
      setCalculating(false);
    }, 2000);
  };

  return (
    <div className="glass-card" style={{ maxWidth: '600px', width: '100%', textAlign: 'center' }}>
      <h2 className="title-glow" style={{ fontSize: '2.5rem', marginBottom: '10px' }}>The Love Meter</h2>
      <p className="subtitle" style={{ marginBottom: '30px' }}>Let's see if we are meant to be...</p>

      <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '30px', flexWrap: 'wrap' }}>
        <input
          type="text"
          value={name1}
          onChange={(e) => setName1(e.target.value)}
          style={{
            padding: '12px 20px',
            borderRadius: '25px',
            border: '1px solid var(--primary)',
            background: 'rgba(255,255,255,0.1)',
            color: 'white',
            fontSize: '1.1rem',
            outline: 'none',
            textAlign: 'center',
            width: '140px'
          }}
        />
        <span style={{ fontSize: '2rem', color: 'var(--primary)', alignSelf: 'center' }}>+</span>
        <input
          type="text"
          value={name2}
          onChange={(e) => setName2(e.target.value)}
          style={{
            padding: '12px 20px',
            borderRadius: '25px',
            border: '1px solid var(--primary)',
            background: 'rgba(255,255,255,0.1)',
            color: 'white',
            fontSize: '1.1rem',
            outline: 'none',
            textAlign: 'center',
            width: '140px'
          }}
        />
      </div>

      {!result && !calculating && (
        <button className="btn" onClick={calculateLove}>Calculate Compatibility</button>
      )}

      {calculating && (
        <div style={{ margin: '20px 0' }}>
          <div style={{ fontSize: '2rem', animation: 'spin 1.5s linear infinite', display: 'inline-block' }}>💖</div>
          <p style={{ marginTop: '10px', color: 'var(--text-muted)' }}>Analyzing stars, history, and vibes...</p>
        </div>
      )}

      {result && !calculating && (
        <div style={{ animation: 'fadeIn 0.5s', marginTop: '20px' }}>
          <div style={{
            fontSize: '4rem',
            fontWeight: 'bold',
            color: 'var(--primary)',
            textShadow: '0 0 20px rgba(255, 77, 109, 0.6)',
            marginBottom: '10px'
          }}>
            {result.score}%
          </div>
          <p style={{ fontSize: '1.5rem', color: 'var(--text-main)', marginBottom: '20px' }}>{result.message}</p>
          <button className="btn-outline" onClick={() => setResult(null)} style={{ padding: '8px 20px', borderRadius: '30px', cursor: 'pointer' }}>Try again</button>
        </div>
      )}

      <style>{`
        @keyframes spin {
          0% { transform: scale(0.8) rotate(0deg); }
          50% { transform: scale(1.2) rotate(180deg); }
          100% { transform: scale(0.8) rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

// Memory Match Game
function MemoryGame() {
  const EMOJIS = ['🍓', '💍', '💌', '💖', '✨', '🌹'];
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [solved, setSolved] = useState([]);
  const [moves, setMoves] = useState(0);

  const initializeGame = () => {
    const shuffledCards = [...EMOJIS, ...EMOJIS]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({ id: index, emoji }));
    setCards(shuffledCards);
    setFlipped([]);
    setSolved([]);
    setMoves(0);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  const handleCardClick = (index) => {
    if (flipped.length === 2 || flipped.includes(index) || solved.includes(index)) return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(moves + 1);
      const firstIndex = newFlipped[0];
      const secondIndex = newFlipped[1];

      if (cards[firstIndex].emoji === cards[secondIndex].emoji) {
        setTimeout(() => {
          setSolved([...solved, firstIndex, secondIndex]);
          setFlipped([]);
        }, 500);
      } else {
        setTimeout(() => setFlipped([]), 1000);
      }
    }
  };

  return (
    <div className="glass-card" style={{ maxWidth: '500px', width: '100%' }}>
      <h3 className="title-glow" style={{ fontSize: '2rem', marginBottom: '10px' }}>Memory Match</h3>
      <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>Moves: {moves}</p>

      {solved.length === cards.length && cards.length > 0 ? (
        <div style={{ animation: 'fadeIn 0.5s', textAlign: 'center' }}>
          <h4 style={{ fontSize: '1.5rem', color: 'var(--primary)', marginBottom: '10px' }}>You won in {moves} moves! 🎉</h4>
          <button className="btn-outline" onClick={initializeGame} style={{ borderRadius: '20px', padding: '10px 20px' }}>Play Again</button>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '10px',
          justifyContent: 'center',
          perspective: '1000px'
        }}>
          {cards.map((card, index) => {
            const isFlipped = flipped.includes(index) || solved.includes(index);
            return (
              <div
                key={card.id}
                onClick={() => handleCardClick(index)}
                style={{
                  aspectRatio: '1/1',
                  background: isFlipped ? 'rgba(255, 255, 255, 0.1)' : 'linear-gradient(135deg, var(--primary), var(--secondary))',
                  border: '1px solid var(--glass-border)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2.5rem',
                  cursor: isFlipped ? 'default' : 'pointer',
                  transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  transition: 'transform 0.4s, background 0.4s',
                  boxShadow: isFlipped ? 'none' : '0 4px 10px rgba(0,0,0,0.3)'
                }}
              >
                <div style={{ transform: isFlipped ? 'rotateY(180deg)' : 'none' }}>
                  {isFlipped ? card.emoji : '?'}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// Scratch Card Love Game
function ScratchCardGame() {
  const [scratched, setScratched] = useState(false);
  const [scratchPercent, setScratchPercent] = useState(0);
  const [currentReason, setCurrentReason] = useState(0);

  const reasons = [
    "Because you make ordinary moments feel like magic.",
    "For the way your eyes crinkle when you laugh really hard.",
    "Because you're the first person I want to talk to when I wake up.",
    "For all the times you've supported me without me even asking.",
    "Because home isn't a place anymore, it's wherever you are."
  ];

  const handleMouseMove = (e) => {
    if (scratched) return;

    // Simulate scratching progress (in a real app this would use Canvas, but this is a CSS trick version)
    setScratchPercent(prev => {
      const newPercent = prev + 2;
      if (newPercent >= 60) {
        setScratched(true);
      }
      return newPercent;
    });
  };

  const nextReason = () => {
    setScratched(false);
    setScratchPercent(0);
    setCurrentReason((prev) => (prev + 1) % reasons.length);
  };

  return (
    <div className="glass-card" style={{ maxWidth: '500px', width: '100%', textAlign: 'center' }}>
      <h3 className="title-glow" style={{ fontSize: '2rem', marginBottom: '10px' }}>Scratch & Reveal</h3>
      <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>Rub the card below to reveal a secret...</p>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '200px',
          margin: '0 auto',
          borderRadius: '16px',
          overflow: 'hidden',
          cursor: scratched ? 'default' : 'pointer',
          boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
          border: '1px solid var(--glass-border)'
        }}
        onMouseMove={handleMouseMove}
        onTouchMove={handleMouseMove}
      >
        {/* The hidden romantic message */}
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'linear-gradient(135deg, #1a0b16, #2d0a1b)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
          zIndex: 1
        }}>
          <span style={{ fontSize: '3rem', marginBottom: '10px' }}>💌</span>
          <h4 style={{ color: 'var(--primary)', marginBottom: '10px', fontSize: '1.2rem' }}>Reason I love you #{currentReason + 1}:</h4>
          <p style={{ color: 'var(--text-main)', fontSize: '1.2rem', fontStyle: 'italic' }}>"{reasons[currentReason]}"</p>
        </div>

        {/* The scratchable overlay layer */}
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'linear-gradient(45deg, #ff0a54, #8338ec)',
          zIndex: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: scratched ? 0 : 1 - (scratchPercent / 100),
          transition: scratched ? 'opacity 1s ease-out' : 'none',
          pointerEvents: scratched ? 'none' : 'auto'
        }}>
          <div style={{
            background: 'rgba(255,255,255,0.2)',
            backdropFilter: 'blur(5px)',
            padding: '10px 20px',
            borderRadius: '30px',
            color: 'white',
            fontWeight: 'bold',
            letterSpacing: '2px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
          }}>
            {scratched ? "" : "SCRATCH ME (RUB HERE)"}
          </div>
        </div>
      </div>

      {scratched && (
        <button
          className="btn"
          onClick={nextReason}
          style={{ marginTop: '20px', animation: 'fadeIn 0.5s' }}
        >
          Give me another one
        </button>
      )}
    </div>
  );
}

// Compliment Generator
function ComplimentGenerator() {
  const [compliment, setCompliment] = useState("Tap the button to discover why I love you today.");
  const [animating, setAnimating] = useState(false);

  const compliments = [
    "Your smile is literally the prettiest thing I've ever seen.",
    "You have the cutest laugh, and it instantly makes my day better.",
    "The way you look at me makes me feel invincible.",
    "You're not just beautiful on the outside, your soul is glowing.",
    "I could listen to you talk about absolutely nothing for hours.",
    "You are the best plot twist of my life.",
    "Just thinking about you makes me smile stupidly at my phone.",
    "You make everything feel effortless and comfortable.",
    "I love how uniquely weird and cute you are.",
    "You're exactly what I've always looking for, without even knowing it."
  ];

  const generate = () => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      const randomComp = compliments[Math.floor(Math.random() * compliments.length)];
      setCompliment(randomComp);
      setAnimating(false);
    }, 600);
  };

  return (
    <div className="glass-card" style={{ maxWidth: '500px', width: '100%', textAlign: 'center' }}>
      <h3 className="title-glow" style={{ fontSize: '2rem', marginBottom: '20px' }}>Daily Compliment</h3>

      <div style={{
        minHeight: '100px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(255, 77, 109, 0.1)',
        padding: '20px',
        borderRadius: '16px',
        border: '1px solid rgba(255, 77, 109, 0.3)',
        marginBottom: '20px',
        opacity: animating ? 0 : 1,
        transition: 'opacity 0.3s',
        transform: animating ? 'scale(0.95)' : 'scale(1)'
      }}>
        <p style={{ fontSize: '1.3rem', fontStyle: 'italic', color: 'var(--text-main)' }}>
          "{compliment}"
        </p>
      </div>

      <button className="btn" onClick={generate} style={{ background: 'linear-gradient(45deg, #ff0a54, #ff477e)' }}>
        Generate Compliment 💌
      </button>
    </div>
  );
}

// Grand Finale component (I love you Baieeee!)
function GrandFinale() {
  const [clicked, setClicked] = useState(false);
  const [hearts, setHearts] = useState([]);

  const triggerLoveExplosion = () => {
    setClicked(true);

    // Generate 50 hearts of varying sizes and positions
    const newHearts = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // Random left percentage
      delay: Math.random() * 2, // Random starting delay
      duration: 3 + Math.random() * 4, // Random fall duration
      size: 1 + Math.random() * 2, // Random size
      color: ['#ff4d6d', '#ff0a54', '#ff758f', '#c9184a'][Math.floor(Math.random() * 4)]
    }));

    setHearts(newHearts);
  };

  return (
    <div style={{
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative'
    }}>
      {!clicked ? (
        <button
          onClick={triggerLoveExplosion}
          style={{
            background: 'linear-gradient(135deg, #ff0a54, #7209b7)',
            color: 'white',
            border: 'none',
            padding: '20px 40px',
            fontSize: '1.5rem',
            borderRadius: '50px',
            cursor: 'pointer',
            boxShadow: '0 10px 30px rgba(255, 10, 84, 0.5)',
            transition: 'transform 0.3s, box-shadow 0.3s',
            fontFamily: "'Playfair Display', serif",
            fontWeight: 'bold',
            zIndex: 10
          }}
          onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
          onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
        >
          Click for a surprise...
        </button>
      ) : (
        <div style={{ animation: 'zoomIn 1s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards', textAlign: 'center', zIndex: 10 }}>
          <h1 style={{
            fontSize: '5rem',
            background: '-webkit-linear-gradient(45deg, #ff0a54, #ffb3c6)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 0 40px rgba(255, 10, 84, 0.4)',
            marginBottom: '10px'
          }}>
            I Love You Babieeee!
          </h1>
          <p style={{ fontSize: '2rem', color: 'var(--text-muted)' }}>Forever and always. ❤️</p>
        </div>
      )}

      {/* Floating Hearts Animation */}
      {clicked && hearts.map(heart => (
        <div
          key={heart.id}
          style={{
            position: 'fixed',
            bottom: '-50px', // Start below screen
            left: `${heart.x}vw`,
            fontSize: `${heart.size}rem`,
            color: heart.color,
            animation: `floatUp ${heart.duration}s linear ${heart.delay}s forwards`,
            zIndex: 5,
            pointerEvents: 'none',
            textShadow: '0 0 10px rgba(255, 255, 255, 0.3)'
          }}
        >
          {['❤️', '💖', '💗', '💕', '💘'][Math.floor(Math.random() * 5)]}
        </div>
      ))}

      <style>{`
        @keyframes floatUp {
          0% { transform: translateY(0) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(-120vh) rotate(360deg); opacity: 0; }
        }
        @keyframes zoomIn {
          0% { transform: scale(0); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

// Background Music Player
function BackgroundMusic() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      left: '20px',
      zIndex: 100,
      background: 'rgba(10, 0, 5, 0.8)',
      padding: '10px 15px',
      borderRadius: '30px',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      border: '1px solid var(--primary)',
      backdropFilter: 'blur(10px)',
      boxShadow: '0 4px 15px rgba(255, 77, 109, 0.3)'
    }}>
      {/* You can change this URL to any romantic song or put an mp3 file in public folder like /song.mp3 */}
      <audio ref={audioRef} loop src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" />

      <button
        onClick={togglePlay}
        style={{
          background: 'var(--primary)',
          border: 'none',
          color: 'white',
          width: '35px',
          height: '35px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          fontSize: '1rem'
        }}
      >
        {isPlaying ? '⏸' : '▶️'}
      </button>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Now Playing</span>
        <span style={{ fontSize: '0.9rem', color: 'white', fontWeight: 'bold' }}>Our Song 🎵</span>
      </div>
    </div>
  );
}

// Envelope Wall / Open When Letters Component
function EnvelopeWall() {
  const [activeLetter, setActiveLetter] = useState(null);

  const letters = [
    { title: "Open when you miss me", message: "I'm right here babieee. Just look at the stars tonight, I'm looking at the same ones. Also, go look in the mirror—that's my favorite view.", icon: "🥺" },
    { title: "Open when you're stressed", message: "Take a deep breath. You are incredibly smart, capable, and beautiful. Everything is going to be okay, and I'm always incredibly proud of you.", icon: "💆‍♀️" },
    { title: "Open when you're mad at me", message: "I'm sorry! I probably said something stupid. But I love you so much it's crazy. Forgive me?", icon: "😔" },
    { title: "Open when you need a smile", message: "Knock knock. Who's there? Olive. Olive who? Olive you so much! (Yeah I know it's cheesy, but I bet you smiled).", icon: "😊" },
    { title: "Open when you feel insecure", message: "Krishi, you are literally the most gorgeous, perfect girl I have ever laid eyes on. Everything about you is a masterpiece to me.", icon: "✨" },
    { title: "Open when you're sleepy", message: "Goodnight my love. Get some rest. I'll be dreaming about you until I get to see you again.", icon: "😴" }
  ];

  return (
    <div className="glass-card" style={{ maxWidth: '800px', width: '100%', textAlign: 'center' }}>
      <h2 className="title-glow" style={{ fontSize: '3rem', marginBottom: '10px' }}>'Open When...' Letters</h2>
      <p className="subtitle" style={{ marginBottom: '30px' }}>Little notes for whatever mood you're in.</p>

      {activeLetter !== null ? (
        <div style={{
          animation: 'zoomIn 0.4s',
          background: 'linear-gradient(135deg, rgba(255, 77, 109, 0.2), rgba(131, 56, 236, 0.2))',
          padding: '40px 20px',
          borderRadius: '16px',
          border: '1px solid var(--primary)',
          position: 'relative'
        }}>
          <span style={{ fontSize: '3rem', display: 'block', marginBottom: '15px' }}>{letters[activeLetter].icon}</span>
          <h3 style={{ color: 'var(--primary)', marginBottom: '20px', fontSize: '1.5rem' }}>{letters[activeLetter].title}</h3>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-main)', fontStyle: 'italic', lineHeight: '1.6' }}>
            "{letters[activeLetter].message}"
          </p>
          <button
            className="btn-outline"
            onClick={() => setActiveLetter(null)}
            style={{ marginTop: '30px', borderRadius: '30px' }}
          >
            Close Letter
          </button>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '20px'
        }}>
          {letters.map((letter, index) => (
            <div
              key={index}
              onClick={() => setActiveLetter(index)}
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px dashed var(--primary)',
                borderRadius: '12px',
                padding: '20px 10px',
                cursor: 'pointer',
                transition: 'all 0.3s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '120px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 77, 109, 0.1)';
                e.currentTarget.style.transform = 'translateY(-5px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <div style={{ color: 'var(--text-main)', fontSize: '1.1rem', fontWeight: '500' }}>
                <div style={{ fontSize: '2rem', marginBottom: '10px' }}>💌</div>
                {letter.title}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Bucket List Component
function BucketList() {
  const [items, setItems] = useState([
    { id: 1, text: "Go on a late night long drive with no destination", done: false },
    { id: 2, text: "Cook a fancy dinner together (and likely inevitably burn it)", done: false },
    { id: 3, text: "Build a blanket fort and watch a movie inside", done: false },
    { id: 4, text: "Take cute photobooth pictures", done: false },
    { id: 5, text: "Bake a cake for no reason", done: false }
  ]);
  const [newItem, setNewItem] = useState("");

  const toggleItem = (id) => {
    setItems(items.map(item => item.id === id ? { ...item, done: !item.done } : item));
  };

  const addItem = () => {
    if (newItem.trim() !== "") {
      setItems([...items, { id: Date.now(), text: newItem, done: false }]);
      setNewItem("");
    }
  };

  return (
    <div className="glass-card" style={{ maxWidth: '600px', width: '100%', textAlign: 'center' }}>
      <h2 className="title-glow" style={{ fontSize: '3rem', marginBottom: '10px' }}>Our Bucket List</h2>
      <p className="subtitle" style={{ marginBottom: '30px' }}>Things we have to do together.</p>

      <div style={{ textAlign: 'left', marginBottom: '30px' }}>
        {items.map(item => (
          <div
            key={item.id}
            onClick={() => toggleItem(item.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '15px 20px',
              background: 'rgba(255, 255, 255, 0.05)',
              border: item.done ? '1px solid var(--primary)' : '1px solid rgba(255,255,255,0.1)',
              borderRadius: '12px',
              marginBottom: '10px',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            <div style={{
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              border: '2px solid var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '15px',
              background: item.done ? 'var(--primary)' : 'transparent'
            }}>
              {item.done && <span style={{ color: 'white', fontSize: '14px' }}>✓</span>}
            </div>
            <span style={{
              fontSize: '1.1rem',
              color: item.done ? 'var(--text-muted)' : 'var(--text-main)',
              textDecoration: item.done ? 'line-through' : 'none'
            }}>
              {item.text}
            </span>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '10px' }}>
        <input
          type="text"
          placeholder="Add a new dream here..."
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addItem()}
          style={{
            flex: 1,
            padding: '12px 20px',
            borderRadius: '25px',
            border: '1px solid rgba(255,255,255,0.2)',
            background: 'rgba(0,0,0,0.3)',
            color: 'white',
            outline: 'none',
            fontSize: '1rem'
          }}
        />
        <button className="btn" onClick={addItem} style={{ padding: '10px 20px', borderRadius: '25px' }}>+</button>
      </div>
    </div>
  );
}

// Secret Vault Component
function SecretVault() {
  const [password, setPassword] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState(false);

  // You can tell him to change this to whatever date or word he wants
  const CORRECT_PASSWORD = "Kira";

  const attemptUnlock = () => {
    // Check password case insensitively
    if (password.toLowerCase() === CORRECT_PASSWORD.toLowerCase()) {
      setUnlocked(true);
      setError(false);
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000); // Clear error after 2s
    }
  };

  return (
    <div className="glass-card" style={{ maxWidth: '600px', width: '100%', textAlign: 'center' }}>
      <h2 className="title-glow" style={{ fontSize: '3rem', marginBottom: '10px' }}>The Secret Vault</h2>

      {!unlocked ? (
        <div style={{ padding: '20px 0' }}>
          <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🔒</div>
          <p style={{ marginBottom: '30px', color: 'var(--text-main)', fontSize: '1.2rem' }}>
            Enter the secret password to unlock a special message. <br />
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>(Hint: What is one of your nicknames?)</span>
          </p>

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '10px' }}>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && attemptUnlock()}
              placeholder="Enter password..."
              style={{
                padding: '12px 20px',
                borderRadius: '25px',
                border: error ? '1px solid #ff0a54' : '1px solid var(--primary)',
                background: 'rgba(255,255,255,0.1)',
                color: 'white',
                outline: 'none',
                textAlign: 'center',
                width: '60%',
                transition: 'border 0.3s'
              }}
            />
            <button className="btn" onClick={attemptUnlock}>Unlock</button>
          </div>
          {error && <p style={{ color: '#ff0a54', animation: 'fadeIn 0.3s' }}>Incorrect password. Try again!</p>}
        </div>
      ) : (
        <div style={{ animation: 'zoomIn 0.5s', padding: '20px', border: '1px solid var(--primary)', borderRadius: '16px', background: 'rgba(255, 77, 109, 0.1)' }}>
          <div style={{ fontSize: '4rem', marginBottom: '10px' }}>🔓</div>
          <h3 style={{ color: 'var(--primary)', fontSize: '2rem', marginBottom: '20px' }}>Access Granted!</h3>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-main)', fontStyle: 'italic', lineHeight: '1.6' }}>
            "I didn't know you would figure it out so fast! Here is your secret message:<br /><br />
            I cherish every single moment I spend with you. The distance between us only makes my heart grow fonder. I cannot wait to see you again. I love you endlessly, my Kira."
          </p>
          <button className="btn-outline" onClick={() => { setUnlocked(false); setPassword(""); }} style={{ marginTop: '30px' }}>Lock Vault</button>
        </div>
      )}
    </div>
  );
}

// Welcome Validation Gate Component
function WelcomeGate({ onEnter }) {
  const [noPosition, setNoPosition] = useState({ top: '0px', left: '0px' });
  const [noClickCount, setNoClickCount] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  const noTexts = [
    "No",
    "Are you sure?",
    "Seriously?",
    "Think again!",
    "Don't do this to me",
    "You're breaking my heart",
    "Click the other button!",
    "I'm not letting you click this",
    "Stop trying!"
  ];

  const moveNoButton = () => {
    setIsHovering(true);
    setNoClickCount((prev) => Math.min(prev + 1, noTexts.length - 1));

    // Calculate random position but keep it within the viewport boundary generally
    // The button has absolute positioning relative to its container when hovered
    const randomTop = Math.floor(Math.random() * 80) - 40; // -40vh to +40vh shift relative to center
    const randomLeft = Math.floor(Math.random() * 80) - 40; // -40vw to +40vw shift relative to center

    setNoPosition({
      top: `${randomTop}vh`,
      left: `${randomLeft}vw`
    });
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      textAlign: 'center',
      background: 'var(--background)'
    }}>
      <div className="glass-card" style={{
        maxWidth: '500px',
        padding: '50px 30px',
        animation: 'fadeIn 1s ease-out'
      }}>
        <h1 className="title-glow" style={{ fontSize: '3.5rem', marginBottom: '20px' }}>Hi Krishi 👋</h1>
        <p style={{ fontSize: '1.5rem', marginBottom: '40px', color: 'var(--text-main)' }}>
          Before I let you enter this website... I have a very important question to ask you.
        </p>

        <h2 style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '50px' }}>
          Do you like me?
        </h2>

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '30px',
          position: 'relative',
          height: '60px',
          alignItems: 'center'
        }}>
          <button
            className="btn"
            onClick={onEnter}
            style={{
              fontSize: '1.5rem',
              padding: '15px 40px',
              zIndex: 10,
              boxShadow: '0 0 20px rgba(255, 77, 109, 0.6)'
            }}
          >
            Yes ❤️
          </button>

          <button
            className="btn-outline"
            onMouseEnter={moveNoButton}
            onClick={moveNoButton} // Added for mobile taps
            style={{
              position: isHovering ? 'absolute' : 'relative',
              top: isHovering ? noPosition.top : 'auto',
              left: isHovering ? noPosition.left : 'auto',
              fontSize: '1.2rem',
              padding: '15px 30px',
              transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
              zIndex: 5,
              whiteSpace: 'nowrap'
            }}
          >
            {noTexts[noClickCount]}
          </button>
        </div>
      </div>
    </div>
  );
}
