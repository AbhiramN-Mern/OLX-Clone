import React, { useState } from 'react';
import './Navbar.css';

// Asset Imports
import Logo from '../../assets/olx_logo.svg';
import SearchIcon from '../../assets/search.svg';
import ArrowIcon from '../../assets/arrow-down.svg';
import FavoriteIcon from '../../assets/favorite.svg';
import ChatIcon from '../../assets/chat.svg';
import NotificationIcon from '../../assets/notification.svg';
import Avatar from '../../assets/avatar.png';

import { useAuth } from '../../Contexts/useAuth';
import { signOut } from 'firebase/auth';
import { auth } from '../../Firebase/Firebase';
import { useNavigate } from 'react-router-dom';

function Navbar({ setShowLogin, setShowSell }) {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);

    const handleSellClick = () => {
        if (user) {
            setShowSell(true);
        } else {
            setShowLogin(true);
        }
    };

    const handleLogout = async () => {
        try {
            await signOut(auth);
            navigate('/');
            setMenuOpen(false);
        } catch (err) {
            console.error('Logout failed', err);
        }
    };

    return (
        <div className='navbarParent'>
            <div className='navbarChild'>

                {/* 1. Logo Section */}
                <div className='logoSection' onClick={() => navigate('/')}>
                    <img src={Logo} alt="OLX Logo" className="logoImg" />
                </div>

                {/* Hamburger Icon for Mobile */}
                <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
                    <div className={`bar ${menuOpen ? 'open' : ''}`}></div>
                    <div className={`bar ${menuOpen ? 'open' : ''}`}></div>
                    <div className={`bar ${menuOpen ? 'open' : ''}`}></div>
                </div>

                {/* 2. Desktop & Mobile Menu Wrapper */}
                <div className={`navLinks ${menuOpen ? 'active' : ''}`}>

                    {/* 2. Location Search */}
                    <div className='locationSearch'>
                        <img src={SearchIcon} alt="" className="searchIcon" />
                        <input type="text" placeholder='India' defaultValue="India" />
                        <img src={ArrowIcon} alt="" className="arrowIcon desktopOnly" />
                    </div>

                    {/* 3. Main Product Search */}
                    <div className='productSearch'>
                        <input type="text" placeholder='Find Cars, Mobile Phones and more...' />
                        <div className='searchButton'>
                            <img src={SearchIcon} alt="Search" />
                        </div>
                    </div>

                    {/* 5. User Actions */}
                    <div className="userActionsWrapper">
                        {user ? (
                            <div className='userActions'>
                                <div className='actionItem' onClick={() => setMenuOpen(false)}>
                                    <img src={FavoriteIcon} alt="Wishlist" />
                                    <span>Wishlist</span>
                                </div>
                                <div className='actionItem3' onClick={() => setMenuOpen(false)}>
                                    <img src={ChatIcon} alt="Chat" />
                                    <span>Chat</span>
                                </div>

                                {/* Avatar & Dropdown */}
                                <div className='profileSection' onClick={() => setProfileOpen(!profileOpen)}>
                                    <div className="flex items-center gap-2"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            if (window.innerWidth < 768) {
                                                user && navigate('/my-ads');
                                                setMenuOpen(false);
                                            } else {
                                                setProfileOpen(!profileOpen);
                                            }
                                        }}>
                                        <img src={Avatar} alt="User" className="userAvatar" />
                                        <span className="mobileOnly font-bold ml-2">My Ads</span>
                                    </div>
                                    <img src={ArrowIcon} alt="" className={`arrowIcon desktopOnly ${profileOpen ? 'rotate-180' : ''}`} />

                                    <div className={`dropdownMenu desktopOnly ${profileOpen ? 'block' : 'hidden'}`}
                                        style={{ display: profileOpen ? 'block' : 'none' }}>
                                        <div className="greeting">Hello, {user.displayName || 'User'}</div>
                                        <div className="menuItem" onClick={() => { navigate('/my-ads'); setProfileOpen(false); }}>My Ads</div>
                                        <div className="menuItem" onClick={handleLogout}>Logout</div>
                                    </div>

                                    
                                    <div className="mobileOnly text-olx-blue font-bold mt-4 cursor-pointer" onClick={handleLogout}>
                                        Logout
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className='loginSection'>
                                <span onClick={() => { setShowLogin(true); setMenuOpen(false); }}>Login</span>
                            </div>
                        )}
                    </div>

                    <div className='sellButtonWrapper' onClick={() => { handleSellClick(); setMenuOpen(false); }}>
                        <div className="sellButtonBody">
                            <span className="plus">+</span>
                            <span>SELL</span>
                        </div>
                    </div>
                </div>

                <div className='actionItem2 desktopOnly'>
                    <img src={NotificationIcon} alt="Notifications" className="bellIcon" />
                </div>

            </div>
        </div>
    );
}

export default Navbar;