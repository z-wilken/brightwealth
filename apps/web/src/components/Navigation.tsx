
"use client";

import Link from 'next/link';
import { useStore } from '../store';
import { toggleMobileMenu } from '@/lib/ui';

interface NavigationProps {
  openModal: (type: string) => void;
}

const Navigation = ({ openModal }: NavigationProps) => {
  const { isLoggedIn, logout } = useStore();

  return (
    <nav className="nav" id="navbar">
      <div className="container">
        <div className="nav-content">
          <a href="#" className="logo">
            BrightWealth
          </a>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><Link href="/stories">Stories</Link></li>
            <li><a href="#about">About</a></li>
            <li><a href="#community">Community</a></li>
            <li><a href="#contact">Contact</a></li>
            {isLoggedIn && (
              <li><Link href="/profile">Profile</Link></li>
            )}
          </ul>
          {isLoggedIn ? (
            <button className="cta-button" onClick={logout}>
              Logout
            </button>
          ) : (
            <button className="cta-button" onClick={() => openModal('login')}>
              Login
            </button>
          )}
          <a href="#" className="cta-button" onClick={() => openModal('join')}>
            Join Community
          </a>
          <button className="mobile-menu-btn" onClick={() => toggleMobileMenu()}>
            ☰
          </button>
          <div className="mobile-menu" id="mobileMenu">
            <a href="#home" onClick={() => toggleMobileMenu()}>Home</a>
            <Link href="/stories" onClick={() => toggleMobileMenu()}>Stories</Link>
            <a href="#about" onClick={() => toggleMobileMenu()}>About</a>
            <a href="#community" onClick={() => toggleMobileMenu()}>Community</a>
            <a href="#contact" onClick={() => toggleMobileMenu()}>Contact</a>
            {isLoggedIn && (
              <Link href="/profile" onClick={() => toggleMobileMenu()}>Profile</Link>
            )}
            <a href="#" onClick={() => { openModal('join'); toggleMobileMenu(); }}>
              Join Community
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
