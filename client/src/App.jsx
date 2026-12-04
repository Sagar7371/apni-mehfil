import { useEffect, useMemo, useRef, useState } from 'react';
import { Activity, ArrowRight, AudioLines, ChevronDown, CircleHelp, Disc3, Headphones, Heart, Home, Library, ListMusic, Menu, Mic2, MoreHorizontal, Music2, Pause, Play, Plus, Radio, Search, SkipBack, SkipForward, Sparkles, Volume2, X } from 'lucide-react';
import { moods, tracks } from './data/tracks';

const navItems = [{ label: 'Mehfil', icon: Home }, { label: 'Explore', icon: Search }, { label: 'Your Library', icon: Library }, { label: 'Your playlists', icon: ListMusic }];
const categories = ['Sab kuch', 'Hindi', 'Bhojpuri', 'Punjabi', 'English', '80s', '90s', '2000s', 'Latest', 'Sad', 'Romantic', 'Devotional'];

function App() {
  const [activeNav, setActiveNav] = useState('Mehfil');
  const [activeCategory, setActiveCategory] = useState('Sab kuch');
  const [query, setQuery] = useState('');
  const [current, setCurrent] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [liked, setLiked] = useState([]);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [playlistOpen, setPlaylistOpen] = useState(false);
  const audioRef = useRef(null);

  const visibleTracks = useMemo(() => tracks.filter(t => {
    const matchesQuery = (t.title + t.artist + t.language + t.era + t.mood).toLowerCase().includes(query.toLowerCase());
    const key = activeCategory.toLowerCase();
    const matchesCategory = activeCategory === 'Sab kuch' || [t.language, t.era, t.mood].some(value => (value || '').toLowerCase().includes(key));
    return matchesQuery && matchesCategory;
  }), [query, activeCategory]);

  useEffect(() => {
    if (!audioRef.current || !current?.audioUrl) return;
    audioRef.current.src = current.audioUrl;
    if (playing) audioRef.current.play().catch(() => setPlaying(false));
  }, [current, playing]);

  const playTrack = (track) => {
    if (!track.audioUrl) { setCurrent(track); setPlaying(false); return; }
    setCurrent(track); setPlaying(true);
  };
  const togglePlay = () => {
    if (!current) { playTrack(tracks[0]); return; }
    if (!current.audioUrl) { setPlaying(false); return; }
    setPlaying(v => !v);
  };
  const playNext = (direction = 1) => {
    const list = visibleTracks.length ? visibleTracks : tracks;
    const index = list.findIndex(t => t.id === current?.id);
    playTrack(list[(index + direction + list.length) % list.length]);
  };
  const toggleLike = id => setLiked(v => v.includes(id) ? v.filter(x => x !== id) : [...v, id]);

  return <div className="app-shell">
    <aside className={`sidebar ${mobileMenu ? 'sidebar-open' : ''}`}>
      <div className="brand"><div className="brand-mark"><AudioLines size={21}/></div><div><strong>अपनी महफ़िल</strong><span>APNI MEHFIL</span></div><button className="icon-btn mobile-close" onClick={() => setMobileMenu(false)}><X size={18}/></button></div>
      <div className="side-label">YOUR SPACE</div>
      <nav>{navItems.map(({label, icon: Icon}) => <button key={label} className={`nav-link ${activeNav === label ? 'active' : ''}`} onClick={() => {setActiveNav(label); setMobileMenu(false);}}><Icon size={18}/>{label}</button>)}</nav>
      <div className="side-divider"/>
      <div className="side-label">YOUR MOODS</div>
      {moods.map(m => <button key={m.name} className="mood-nav" onClick={() => {setQuery(m.name === 'Ishq' ? 'Romantic' : m.name === 'Dard' ? 'Sad' : m.name); setActiveNav('Explore');}}><span>{m.emoji}</span>{m.name}</button>)}
      <div className="sidebar-bottom"><div className="mini-note"><Sparkles size={16}/><p><b>Har gaane ki apni kahaani.</b><br/>Aaj apni wali suno.</p></div><span className="sidebar-foot">MADE FOR MUSIC LOVERS · INDIA</span></div>
    </aside>

    <main className="main-area">
      <header className="topbar"><button className="icon-btn menu-toggle" onClick={() => setMobileMenu(true)}><Menu/></button><div className="breadcrumbs">APNI MEHFIL <span>/</span> {activeNav.toUpperCase()}</div><div className="top-actions"><label className="search-box"><Search size={17}/><input value={query} onChange={e => {setQuery(e.target.value); setActiveNav('Explore');}} placeholder="Gaana, artist ya mood dhoondo..."/><kbd>⌘ K</kbd></label><button className="avatar">S</button></div></header>

      <div className="content">
        <section className="welcome-row"><div><div className="eyebrow"><span className="live-dot"/> A PLACE FOR EVERY KIND OF FEELING</div><h1>Har mood ki<br/><em>apni mehfil.</em></h1><p className="intro">Kabhi purani yaadon mein, kabhi naye gaanon ke saath.<br className="desktop-break"/> Aaj dil kya sunna chahta hai?</p></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-disc"><Disc3 size={112} strokeWidth={0.8}/><span/></div><div className="hero-tag tag-one">✦ 90s ki yaadein</div><div className="hero-tag tag-two">♫ Bhojpuri beats</div><div className="hero-tag tag-three">♡ Dil se</div></div></section>

        <section className="music-hub">
          <div className="music-hub-head"><div><span className="eyebrow">TUNE INTO YOUR VIBE</span><h2>Choose your music world</h2><p>Apni pasand ka genre chuno aur mehfil shuru karo.</p></div><span className="hub-live"><i/> NOW PLAYING</span></div>
          <div className="genre-switcher" aria-label="Choose music genre">{categories.map(c => <button key={c} className={`genre-pill ${activeCategory === c ? 'active' : ''}`} onClick={() => setActiveCategory(c)}>{c === 'Sab kuch' ? '✦ ' : ''}{c}</button>)}</div>
          <div className="center-player">
            <div className="center-art">{current ? <img src={current.cover} alt={current.title}/> : <div className="center-art-placeholder"><Disc3 size={76}/><span>♪</span></div>}</div>
            <div className="center-track-info"><span className="eyebrow">{current ? 'NOW SELECTED' : 'YOUR MUSIC PLAYER'}</span><h3>{current?.title || 'Apni Mehfil Radio'}</h3><p>{current?.artist || 'Choose a song and let the music begin'}</p><div className="center-track-tags"><span>{current?.language || activeCategory}</span><span>{current?.era || 'All moods · All eras'}</span></div></div>
            <div className="center-player-actions"><button className="center-play-btn" onClick={togglePlay} aria-label={playing ? 'Pause music' : 'Play music'}>{playing ? <Pause size={23} fill="currentColor"/> : <Play size={23} fill="currentColor"/>}</button><span>{playing ? 'PLAYING' : current && !current.audioUrl ? 'PREVIEW ONLY' : 'PRESS PLAY'}</span></div>
          </div>
          <div className="youtube-playlist-card audio-playlist-card">
            <div className="youtube-playlist-heading">
              <div><span className="eyebrow">YOUR SHARED PLAYLIST</span><h3>Listen to your music mix</h3><p>Tap the play button to open your YouTube playlist and start listening.</p></div>
            </div>
            <div className="audio-playlist-visual">
              <div className="audio-playlist-icon"><AudioLines size={30}/></div>
              <div><strong>New Jukebox 2026 · Bhojpuri Hits</strong><span>Your shared YouTube playlist</span></div>
              <button type="button" className="playlist-play-button" onClick={() => setPlaylistOpen(true)} aria-label="Play YouTube playlist"><Play size={20} fill="currentColor"/><span>PLAY</span></button>
            </div>
          </div>
          {playlistOpen && <div role="dialog" aria-modal="true" aria-label="YouTube playlist player" onClick={() => setPlaylistOpen(false)} style={{position:'fixed', inset:0, zIndex:1000, background:'rgba(8,6,12,.88)', display:'grid', placeItems:'center', padding:'20px'}}>
            <div onClick={e => e.stopPropagation()} style={{width:'min(900px, 100%)', background:'#1d1724', border:'1px solid rgba(255,255,255,.12)', borderRadius:'18px', padding:'16px', boxShadow:'0 24px 80px rgba(0,0,0,.55)'}}>
              <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', gap:'12px', marginBottom:'12px'}}>
                <div><span className="eyebrow">NOW PLAYING</span><h3 style={{margin:'4px 0 0'}}>Your YouTube playlist</h3></div>
                <button type="button" className="icon-btn" onClick={() => setPlaylistOpen(false)} aria-label="Close player"><X size={20}/></button>
              </div>
              <iframe title="Apni Mehfil playlist player" src="https://www.youtube-nocookie.com/embed/videoseries?list=PLUwTl281uD8w" width="100%" height="420" style={{display:'block', width:'100%', border:0, borderRadius:'12px', background:'#100d14'}} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
            </div>
          </div>}
          <div className="hub-footnote">Choose Hindi, Bhojpuri, 80s, 90s, latest hits and more from the genre bar.</div>
        </section>
        <section className="section mood-section"><div className="section-heading"><div><span className="eyebrow">FOLLOW YOUR FEELING</span><h2>Aaj ka mood kya hai?</h2></div><button className="text-link" onClick={() => setActiveNav('Explore')}>Explore all <ArrowRight size={15}/></button></div><div className="mood-grid">{moods.map(m => <button key={m.name} className={`mood-card ${m.color}`} onClick={() => {setQuery(m.name);setActiveNav('Explore');}}><span className="mood-emoji">{m.emoji}</span><b>{m.name}</b><small>{m.note}</small><ArrowRight className="mood-arrow" size={16}/></button>)}</div></section>

        <section className="section"><div className="section-heading"><div><span className="eyebrow">A LITTLE BIT OF EVERYTHING</span><h2>Har daur, har zubaan.</h2></div><span className="section-count">{visibleTracks.length} TRACKS</span></div><div className="chip-row">{categories.map(c => <button key={c} className={`chip ${activeCategory === c ? 'selected' : ''}`} onClick={() => setActiveCategory(c)}>{c}</button>)}</div><div className="track-grid">{visibleTracks.map((track, i) => <article className="track-card" key={track.id}><button className="cover-wrap" onClick={() => playTrack(track)}><img src={track.cover} alt="Album artwork" loading="lazy"/><span className="cover-play"><Play size={19} fill="currentColor"/></span></button><div className="track-meta"><div><b>{track.title}</b><span>{track.artist}</span></div><button className={`like-btn ${liked.includes(track.id) ? 'liked' : ''}`} onClick={() => toggleLike(track.id)} aria-label="Like song"><Heart size={17} fill={liked.includes(track.id) ? 'currentColor' : 'none'}/></button></div><div className="track-tags"><span>{track.era}</span><span>{track.language}</span></div></article>)}</div>{visibleTracks.length === 0 && <div className="empty-state">Is mehfil mein abhi ye gaana nahi mila. Koi aur search karke dekho.</div>}</section>

        <section className="quote-banner"><div className="quote-icon">“</div><div><span className="eyebrow">MEHFIL KI BAAT</span><h2>Gaane sirf sune nahi jaate,<br/><em>mehsoos kiye jaate hain.</em></h2></div><div className="quote-wave"><AudioLines size={62}/></div></section>
        <footer><span>© 2026 APNI MEHFIL</span><span>Har mood, har daur, har zubaan.</span><span>Made with ♡ in India</span></footer>
      </div>
    </main>

    <aside className="right-rail"><div className="rail-top"><span className="eyebrow">YOUR MEHFIL, LIVE</span><div className="listener-card"><div className="listener-icon"><Radio size={19}/></div><div><strong>Music, without the noise.</strong><span>Ad-free player for authorized tracks</span></div></div></div><div className="rail-section"><div className="rail-heading"><span>THIS WEEK'S PICKS</span><MoreHorizontal size={18}/></div>{tracks.slice(0,4).map((t,i)=><button className="rail-track" key={t.id} onClick={() => playTrack(t)}><img src={t.cover} alt=""/><span><b>{t.title}</b><small>{t.era}</small></span><span className="rail-number">0{i+1}</span></button>)}</div><div className="rail-card"><div className="rail-card-art"><Headphones size={35}/><span>♪</span></div><span className="eyebrow">A SMALL REMINDER</span><h3>Good music.<br/>Good company.</h3><p>Apni mehfil mein aapka swagat hai.</p></div><div className="rail-footer"><span><Activity size={14}/> DEMO EXPERIENCE</span><span><CircleHelp size={14}/> Music rights matter</span></div></aside>

    <div className="player-bar"><div className="now-playing">{current ? <img src={current.cover} alt=""/> : <div className="player-placeholder"><Music2 size={19}/></div>}<div><b>{current?.title || 'Apni Mehfil Radio'}</b><span>{current?.artist || 'Choose a track to begin'}</span></div><button className={`like-btn ${current && liked.includes(current.id) ? 'liked' : ''}`} onClick={() => current && toggleLike(current.id)}><Heart size={17} fill={current && liked.includes(current.id) ? 'currentColor' : 'none'}/></button></div><div className="player-controls"><div className="control-buttons"><button onClick={() => playNext(-1)} aria-label="Previous"><SkipBack size={18}/></button><button className="main-play" onClick={togglePlay} aria-label="Play or pause">{playing ? <Pause size={18} fill="currentColor"/> : <Play size={18} fill="currentColor"/>}</button><button onClick={() => playNext(1)} aria-label="Next"><SkipForward size={18}/></button></div><div className="progress-row"><span>0:00</span><div className="progress-track"><span/></div><span>—:—</span></div></div><div className="player-volume"><AudioLines size={17}/><span>Local demo player</span><Volume2 size={18}/></div></div>
    <audio ref={audioRef} onEnded={() => playNext(1)} />
  </div>;
}

export default App;