import React, { useState, useRef } from 'react';
import html2canvas from 'html2canvas';
import './index.css';

// SVG Icons
const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

const HistoryIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 3v5h5"></path>
    <path d="M3.05 13A9 9 0 1 0 6 5.3L3 8"></path>
    <polyline points="12 7 12 12 15 15"></polyline>
  </svg>
);

const CopyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
  </svg>
);

const DownloadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="7 10 12 15 17 10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
);

// Hangul Decomposition Logic
const decomposeHangul = (str) => {
  const CHO = ["ㄱ", "ㄲ", "ㄴ", "ㄷ", "ㄸ", "ㄹ", "ㅁ", "ㅂ", "ㅃ", "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅉ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"];
  const JUNG = ["ㅏ", "ㅐ", "ㅑ", "ㅒ", "ㅓ", "ㅔ", "ㅕ", "ㅖ", "ㅗ", "ㅘ", "ㅙ", "ㅚ", "ㅛ", "ㅜ", "ㅝ", "ㅞ", "ㅟ", "ㅠ", "ㅡ", "ㅢ", "ㅣ"];
  const JONG = ["", "ㄱ", "ㄲ", "ㄳ", "ㄴ", "ㄵ", "ㄶ", "ㄷ", "ㄹ", "ㄺ", "ㄻ", "ㄼ", "ㄽ", "ㄾ", "ㄿ", "ㅀ", "ㅁ", "ㅂ", "ㅄ", "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"];

  const result = [];
  for (let i = 0; i < str.length; i++) {
    const code = str.charCodeAt(i) - 0xAC00;
    if (code > -1 && code < 11172) {
      const choIdx = Math.floor(code / 588);
      const jungIdx = Math.floor((code % 588) / 28);
      const jongIdx = code % 28;
      result.push(CHO[choIdx], JUNG[jungIdx]);
      if (jongIdx !== 0) result.push(JONG[jongIdx]);
    } else {
      result.push(str.charAt(i));
    }
  }
  return result;
};

const getSyllableBreakdown = (koreanName) => {
  return koreanName.split('').map(char => {
    return {
      char: char,
      jamo: decomposeHangul(char)
    };
  });
};

// Expanded Mock database
const nameDatabase = {
  jessica: { original: 'Jessica', korean: '제시카', meaning: 'A name imbued with beauty and elegance', soundsLike: 'Je-si-ka' },
  daniel: { original: 'Daniel', korean: '다니엘', meaning: 'A guardian of strong faith and wisdom', soundsLike: 'Da-ni-el' },
  michael: { original: 'Michael', korean: '마이클', meaning: 'A name symbolizing noble spirit and strength', soundsLike: 'Ma-i-keul' },
  emily: { original: 'Emily', korean: '에밀리', meaning: 'One with sincerity and a warm heart', soundsLike: 'E-mil-li' },
  sophia: { original: 'Sophia', korean: '소피아', meaning: 'Deep wisdom that lights up the world', soundsLike: 'So-pi-a' },
  david: { original: 'David', korean: '데이비드', meaning: 'A courageous leader loved by all', soundsLike: 'De-i-bi-deu' },
  john: { original: 'John', korean: '존', meaning: 'A gracious and merciful soul', soundsLike: 'Jon' },
  alex: { original: 'Alex', korean: '알렉스', meaning: 'A righteous defender who protects all', soundsLike: 'Al-lek-seu' },
  olivia: { original: 'Olivia', korean: '올리비아', meaning: 'The olive tree bringing peace and prosperity', soundsLike: 'Ol-li-bi-a' },
  liam: { original: 'Liam', korean: '리암', meaning: 'A steadfast warrior with strong will', soundsLike: 'Ri-am' },
  chloe: { original: 'Chloe', korean: '클로에', meaning: 'Blooming beautifully like a young green shoot', soundsLike: 'Keul-lo-e' },
  'chloé': { original: 'Chloé', korean: '클로에', meaning: 'Blooming beautifully like a young green shoot', soundsLike: 'Keul-lo-e' }
};

const getGeminiName = async (name) => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('API_KEY_MISSING');
  }

  const prompt = `Convert the following English name to a naturally sounding Korean name (Hangul). If it's a famous name or standard format, use the standard phonetic translation (e.g., Tomson -> 톰슨). Also, provide a short, poetic meaning for this Korean name in English, and the English phonetic pronunciation of the Korean name.
  
Return ONLY a valid JSON object with the exact following structure, no other text or markdown:
{
  "korean": "Hangul letters",
  "meaning": "Poetic meaning in English",
  "soundsLike": "English pronunciation"
}

Name to convert: ${name}`;

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json"
      }
    }),
  });

  if (!response.ok) {
    throw new Error('API_ERROR');
  }

  const data = await response.json();
  const text = data.candidates[0].content.parts[0].text;
  return JSON.parse(text);
};

const mapNameToKorean = async (name) => {
  const norm = name.toLowerCase().trim();
  let data;

  if (nameDatabase[norm]) {
    data = { ...nameDatabase[norm] };
  } else {
    try {
      // 1. Try Gemini API first
      const geminiResult = await getGeminiName(name);
      data = {
        original: name,
        korean: geminiResult.korean,
        meaning: geminiResult.meaning,
        soundsLike: geminiResult.soundsLike
      };
    } catch (err) {
      console.warn("Gemini API Error or Missing Key, using fallback.", err);
      // 2. Basic fallback mapping
      let transformed = norm
        .replace(/tom/g, '톰').replace(/son/g, '슨').replace(/sam/g, '샘').replace(/cam/g, '캠')
        .replace(/ton/g, '튼').replace(/mon/g, '몬').replace(/don/g, '돈').replace(/ron/g, '론')
        .replace(/lon/g, '론').replace(/tion/g, '션').replace(/sion/g, '전')
        .replace(/a/g, '아').replace(/e|é|è|ê/g, '에').replace(/i/g, '이').replace(/o/g, '오').replace(/u/g, '우')
        .replace(/k|c/g, '크').replace(/t/g, '트').replace(/p/g, '프').replace(/r|l/g, '르').replace(/m/g, '므')
        .replace(/n/g, '느').replace(/s/g, '스').replace(/b/g, '브').replace(/d/g, '드').replace(/g/g, '그')
        .replace(/h/g, '흐').replace(/v/g, '브').replace(/z/g, '즈').replace(/j/g, '즈').replace(/w/g, '워')
        .replace(/y/g, '야').replace(/x/g, '크스').replace(/q/g, '큐');

      let koreanName = transformed;
      if (!koreanName || koreanName.length === 0) koreanName = '한솔';
      if (koreanName.length > 6) koreanName = koreanName.substring(0, 6);

      data = {
        original: name,
        korean: koreanName,
        meaning: "A newly born name containing unique light and energy",
        soundsLike: name
      };
    }
  }

  return {
    ...data,
    strokes: decomposeHangul(data.korean),
    breakdown: getSyllableBreakdown(data.korean)
  };
};

// --- 한글 쓰기 애니메이션 컴포넌트 추가 ---
const HangulWriter = ({ text }) => {
  const [visibleChars, setVisibleChars] = React.useState([]);
  const [activeStroke, setActiveStroke] = React.useState('');

  React.useEffect(() => {
    setVisibleChars([]);
    setActiveStroke('');
    let isCancelled = false;

    const animate = async () => {
      const syllables = text.split('');
      for (let i = 0; i < syllables.length; i++) {
        if (isCancelled) return;
        const char = syllables[i];
        const strokes = decomposeHangul(char);

        // 초성, 중성, 종성 획을 하나씩 보여줌
        for (let j = 0; j < strokes.length; j++) {
          if (isCancelled) return;
          setActiveStroke(strokes[j]);
          await new Promise(r => setTimeout(r, 300)); // 쓰는 속도 제어
        }

        if (isCancelled) return;
        // 음절 완성 시 획을 지우고 전체 글자 표시
        setActiveStroke('');
        setVisibleChars(prev => [...prev, char]);
        await new Promise(r => setTimeout(r, 100));
      }
    };

    if (text) animate();

    return () => {
      isCancelled = true;
    };
  }, [text]);

  return (
    <div className="korean-name">
      {visibleChars.map((char, i) => (
        <div key={i} className="syllable-wrapper char-written">
          <span className="korean-font">{char}</span>
        </div>
      ))}
      {activeStroke && (
        <div className="syllable-wrapper">
          <div className="active-stroke stroke-writing korean-font">{activeStroke}</div>
        </div>
      )}
    </div>
  );
};

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [apiError, setApiError] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const cardRef = useRef(null);

  const handleDownload = async () => {
    if (!cardRef.current || !result || isDownloading) return;

    setIsDownloading(true);
    cardRef.current.classList.add('exporting');

    // 약간의 딜레이를 주어 DOM에 클래스가 안정적으로 적용되게 함
    await new Promise(resolve => setTimeout(resolve, 150));

    try {
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: '#f7f4eb', /* Updated to bright traditional Hanji color */
        scale: 2 /* High-resolution export */
      });
      const image = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = image;
      a.download = `Korean_Name_${result.original}.png`;
      // Anchor element must be appended to the body for the click to trigger a download in some browsers
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch (err) {
      console.error("Failed to capture image", err);
    } finally {
      cardRef.current.classList.remove('exporting');
      setIsDownloading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;

    setIsLoading(true);
    setResult(null);
    setCopied(false);
    setApiError(false);

    try {
      const resultData = await mapNameToKorean(searchTerm);
      setResult(resultData);

      // If the result returned from fallback because API key is missing
      if (!import.meta.env.VITE_GEMINI_API_KEY && !nameDatabase[searchTerm.toLowerCase().trim()]) {
        setApiError(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (result) {
      navigator.clipboard.writeText(`${result.korean} (${result.original})`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="nav-logo">
          <div className="logo-icon korean-font">한</div>
          <div className="logo-text">NameMagic</div>
        </div>
        <div className="nav-links">
          <button className="nav-btn" aria-label="History"><HistoryIcon /></button>
          <button className="nav-btn" aria-label="Profile"><UserIcon /></button>
        </div>
      </nav>

      <main className="main-content">
        <header className="hero-section">
          <h1 className="hero-title fade-in">
            Reveal Your <span className="highlight-text korean-font">한글</span> Identity
          </h1>
          <p className="hero-subtitle fade-in" style={{ animationDelay: '0.2s' }}>
            Discover the unique light hidden within your name. Reborn along the stroke of the brush.
          </p>

          <form onSubmit={handleSearch} className="search-bar fade-in" style={{ animationDelay: '0.4s' }}>
            <input
              type="text"
              placeholder="Enter your name (e.g. Jessica)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
              autoFocus
            />
            <button type="submit" className="search-btn" disabled={isLoading}>
              {isLoading ? <div className="spinner"></div> : <SearchIcon />}
            </button>
          </form>
        </header>

        {isLoading && (
          <div className="loading-state fade-in">
            <div className="brush-loader korean-font">한</div>
            <p>Crafting your unique identity...</p>
          </div>
        )}

        {result && !isLoading && (
          <section className="result-card fade-in" ref={cardRef}>
            {/* Traditional Korean Corners */}
            <div className="corner-ornament corner-tl"></div>
            <div className="corner-ornament corner-tr"></div>
            <div className="corner-ornament corner-bl"></div>
            <div className="corner-ornament corner-br"></div>

            <div className="card-header">
              <span className="original-name">{result.original}</span>
              <button className="nav-btn" onClick={handleCopy} title="Copy result">
                {copied ? <span className="copied-toast">Copied!</span> : <CopyIcon />}
              </button>
            </div>

            {apiError && (
              <div style={{ background: 'rgba(236,72,153,0.1)', color: '#ec4899', padding: '1rem', borderRadius: '12px', marginBottom: '2rem', textAlign: 'center', border: '1px solid rgba(236,72,153,0.2)' }}>
                ⚠ For AI translation, create an <strong>.env</strong> file in the root folder with <br />
                <code>VITE_GEMINI_API_KEY=Your_Key</code> (Currently running on basic logic)
              </div>
            )}

            <div className="korean-display">
              <HangulWriter text={result.korean} />
              <div className="pronunciation fade-in" style={{ animationDelay: '1s' }}>Pronunciation: {result.soundsLike}</div>
            </div>

            <div className="meaning-section fade-in" style={{ animationDelay: '1.2s' }}>
              <div className="meaning-box">
                <p>{result.meaning}</p>
              </div>
            </div>

            <div className="strokes-section">
              <h3 style={{ textAlign: 'center', marginBottom: '2rem' }}>How to Build Your Name</h3>
              <div style={{ textAlign: 'center', color: '#706863', fontSize: '0.9rem', marginBottom: '1.5rem', fontStyle: 'italic' }}>
                * Korean characters are built like blocks! Write them generally from <b>Left to Right</b> and <b>Top to Bottom</b>.
              </div>
              <div className="strokes-grid">
                {result.breakdown && result.breakdown.map((block, index) => (
                  <div key={index} className="breakdown-row fade-in" style={{ animationDelay: `${0.2 + index * 0.2}s` }}>
                    <div className="jamo-steps">
                      {block.jamo.map((j, jIndex) => (
                        <React.Fragment key={jIndex}>
                          <div className="stroke-box korean-font">{j}</div>
                          {jIndex < block.jamo.length - 1 && <span className="math-sign">+</span>}
                        </React.Fragment>
                      ))}
                    </div>
                    <span className="math-sign">=</span>
                    <div className="stroke-box final-block korean-font">{block.char}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="result-footer" data-html2canvas-ignore="true">
              <button className="primary-btn" onClick={handleDownload} disabled={isDownloading}>
                <DownloadIcon />
                <span>{isDownloading ? 'Generating Image...' : 'Download Calligraphy Card'}</span>
              </button>
            </div>
          </section>
        )}
      </main>

      <footer className="footer">
        <p>&copy; 2026 Korean Name Magic Writer. Crafted by AI Designer Youngja.</p>
      </footer>
    </div>
  );
}

export default App;
