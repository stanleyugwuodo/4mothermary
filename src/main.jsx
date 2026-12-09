import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, BookOpen, Menu, PenLine, Quote, Send, Sparkles } from 'lucide-react';
import './style.css';

const phone = '2348124579204';
const message = encodeURIComponent('Hello 4MotherMary, I would love to know more about your books.');
const whatsapp = `https://wa.me/${phone}?text=${message}`;

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="announcement"><span className="tiny-star">✳</span> WELCOME TO THE WORLD OF 4MOTHERMARY <span className="tiny-star">✳</span></div>
      <header className="header wrap">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">4</span><span>MotherMary<small>THE AUTHOR'S CORNER</small></span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}><Menu size={22}/></button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#home" onClick={closeMenu}>Home</a><a href="#about" onClick={closeMenu}>The Author</a><a href="#books" onClick={closeMenu}>Books</a><a href="#connect" onClick={closeMenu}>Connect</a>
          <a className="nav-cta" href={whatsapp} target="_blank" rel="noreferrer">Get in touch <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span></span> WORDS WITH MEANING. STORIES WITH HEART.</div>
          <h1>Every book opens<br/>a <em>new world.</em></h1>
          <p className="hero-lead">Welcome to 4MotherMary — a home for books, thoughtful words and stories waiting to be discovered.</p>
          <div className="hero-actions"><a className="button button-dark" href="#books">Explore the books <ArrowUpRight size={17}/></a><a className="text-link" href="#about">Meet the author <span>→</span></a></div>
          <div className="hero-note"><span className="note-line"></span><span>A little time with a good book can stay with you for a lifetime.</span></div>
        </div>
        <div className="hero-art" aria-label="Decorative illustration of books">
          <div className="sun-disc"></div><div className="art-caption">THE POWER OF<br/><i>THE WRITTEN WORD</i></div>
          <div className="book-stack">
            <div className="book book-back"><span>IDEAS & INSPIRATION</span></div>
            <div className="book book-mid"><span>STORIES TO REMEMBER</span></div>
            <div className="book book-front"><b>4</b><strong>Mother<br/>Mary</strong><small>A WORLD IN WORDS</small></div>
          </div>
          <div className="art-spark">✳</div><div className="art-foot">READ · REFLECT · GROW</div>
        </div>
      </section>

      <section className="ticker"><div>READ WITH CURIOSITY <span>✳</span> THINK WITH PURPOSE <span>✳</span> LIVE THE STORY <span>✳</span> READ WITH CURIOSITY <span>✳</span> THINK WITH PURPOSE <span>✳</span></div></section>

      <section className="intro section wrap" id="about">
        <div className="section-label"><span>01 / A NOTE FROM THE AUTHOR</span><i></i></div>
        <div className="intro-grid"><div><h2>Some words are read.<br/><em>Some are felt.</em></h2></div><div className="intro-text"><p>Books have a special way of bringing people closer to ideas, emotions and possibilities. 4MotherMary is a space created to share that experience with readers.</p><p>Whether you are searching for a fresh perspective, a meaningful read or your next favourite book, you are in the right place.</p><a className="under-link" href={whatsapp} target="_blank" rel="noreferrer">Say hello to the author <ArrowUpRight size={16}/></a></div></div>
      </section>

      <section className="books-section" id="books"><div className="wrap section">
        <div className="section-label light"><span>02 / THE BOOKSHELF</span><i></i></div>
        <div className="books-heading"><div><p className="kicker">FIND YOUR NEXT READ</p><h2>Stories worth<br/><em>making time for.</em></h2></div><p className="books-description">A growing collection of books from 4MotherMary. More titles and details will be added as they become available.</p></div>
        <div className="shelf-grid">
          <article className="shelf-card featured"><div className="cover cover-one"><div className="cover-top">4MOTHERMARY <span>✳</span></div><div className="cover-center"><span>YOUR NEXT</span><b>Great<br/>Read</b><i>begins here</i></div><div className="cover-bottom">A BOOK IS A JOURNEY</div></div><div className="shelf-info"><span className="book-tag">FEATURED COLLECTION</span><h3>Discover the collection</h3><p>Explore books and find a story that speaks to you.</p><a href={whatsapp} target="_blank" rel="noreferrer">Ask about available books <ArrowUpRight size={15}/></a></div></article>
          <article className="shelf-card"><div className="cover cover-two"><div className="cover-top">4MOTHERMARY</div><div className="cover-center"><span>NEW PERSPECTIVES</span><b>Words<br/>That<br/>Inspire</b><i>ideas to carry with you</i></div><div className="cover-bottom">READ · REFLECT · GROW</div></div><div className="shelf-info"><span className="book-tag">MORE TO EXPLORE</span><h3>Find a meaningful read</h3><p>Get in touch for information about titles and editions.</p><a href={whatsapp} target="_blank" rel="noreferrer">Enquire on WhatsApp <ArrowUpRight size={15}/></a></div></article>
          <article className="shelf-card"><div className="cover cover-three"><div className="cover-top">THE 4MOTHERMARY LIBRARY</div><div className="cover-center"><span>OPEN A BOOK</span><b>Enter a<br/>New World</b><i>one page at a time</i></div><div className="cover-bottom">THERE IS ALWAYS MORE TO DISCOVER</div></div><div className="shelf-info"><span className="book-tag">YOUR READING JOURNEY</span><h3>Your next chapter awaits</h3><p>Ask about books, availability and how to order.</p><a href={whatsapp} target="_blank" rel="noreferrer">Contact the author <ArrowUpRight size={15}/></a></div></article>
        </div>
        <p className="placeholder-note">Book cover artwork shown as a temporary visual concept. Official titles, covers and descriptions can be added here.</p>
      </div></section>

      <section className="quote-section wrap"><Quote className="quote-icon" size={30}/><blockquote>“A book is more than pages and ink. It is an invitation to see the world differently.”</blockquote><span>THE 4MOTHERMARY READING PHILOSOPHY</span></section>

      <section className="contact-section" id="connect"><div className="wrap contact-inner"><div><p className="kicker">03 / LET'S CONNECT</p><h2>Have a book in mind?<br/><em>Let's talk.</em></h2><p className="contact-copy">For book enquiries, availability, collaborations or a simple hello, reach out directly.</p></div><div className="contact-card"><div className="contact-icon"><Send size={22}/></div><span>START A CONVERSATION</span><h3>Connect with<br/>4MotherMary</h3><a className="button button-light" href={whatsapp} target="_blank" rel="noreferrer">Chat on WhatsApp <ArrowUpRight size={17}/></a><p>+234 812 457 9204</p></div></div></section>

      <footer className="footer wrap"><a className="brand footer-brand" href="#home"><span className="brand-mark">4</span><span>MotherMary<small>THE AUTHOR'S CORNER</small></span></a><p>Stories, ideas and words worth sharing.</p><span className="copyright">© {new Date().getFullYear()} 4MotherMary. All rights reserved.</span></footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);