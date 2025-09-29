import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { MdOutlineCancel } from 'react-icons/md';
import { TooltipComponent } from '@syncfusion/ej2-react-popups';

import { links } from '../data/dummy';
import { useStateContext } from '../contexts/ContextProvider';

// Composant Logo SVG COMPLET avec animations
const FeedForwardLogo = () => {
  return (
    <svg width="120" height="120" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" className="mx-auto">
      <defs>
        <linearGradient id="blueGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{stopColor:'#2563eb', stopOpacity:1}} />
          <stop offset="100%" style={{stopColor:'#1e40af', stopOpacity:1}} />
        </linearGradient>
        
        <linearGradient id="orangeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{stopColor:'#f97316', stopOpacity:1}} />
          <stop offset="100%" style={{stopColor:'#ea580c', stopOpacity:1}} />
        </linearGradient>
        
        <filter id="shadow">
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodOpacity="0.15"/>
        </filter>
      </defs>
      
      <circle cx="200" cy="200" r="180" fill="#f8fafc" opacity="0.5"/>
      
      <circle cx="120" cy="280" r="12" fill="url(#orangeGradient)" filter="url(#shadow)">
        <animate attributeName="r" values="12;14;12" dur="2s" repeatCount="indefinite"/>
      </circle>
      
      <circle cx="150" cy="240" r="14" fill="url(#orangeGradient)" filter="url(#shadow)">
        <animate attributeName="r" values="14;16;14" dur="2s" begin="0.2s" repeatCount="indefinite"/>
      </circle>
      
      <circle cx="180" cy="200" r="16" fill="url(#blueGradient)" filter="url(#shadow)">
        <animate attributeName="r" values="16;18;16" dur="2s" begin="0.4s" repeatCount="indefinite"/>
      </circle>
      
      <circle cx="210" cy="160" r="18" fill="url(#blueGradient)" filter="url(#shadow)">
        <animate attributeName="r" values="18;20;18" dur="2s" begin="0.6s" repeatCount="indefinite"/>
      </circle>
      
      <circle cx="240" cy="120" r="20" fill="url(#blueGradient)" filter="url(#shadow)">
        <animate attributeName="r" values="20;22;20" dur="2s" begin="0.8s" repeatCount="indefinite"/>
      </circle>
      
      <g transform="translate(270, 80)">
        <path d="M 0,-25 L 7,-7 L 26,-7 L 11,4 L 17,22 L 0,11 L -17,22 L -11,4 L -26,-7 L -7,-7 Z" 
              fill="url(#orangeGradient)" 
              filter="url(#shadow)">
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 0 0"
            to="360 0 0"
            dur="10s"
            repeatCount="indefinite"/>
          <animate attributeName="opacity" values="1;0.7;1" dur="2s" repeatCount="indefinite"/>
        </path>
      </g>
      
      <line x1="120" y1="280" x2="150" y2="240" stroke="url(#orangeGradient)" strokeWidth="3" opacity="0.3" strokeLinecap="round"/>
      <line x1="150" y1="240" x2="180" y2="200" stroke="url(#blueGradient)" strokeWidth="3" opacity="0.3" strokeLinecap="round"/>
      <line x1="180" y1="200" x2="210" y2="160" stroke="url(#blueGradient)" strokeWidth="3" opacity="0.3" strokeLinecap="round"/>
      <line x1="210" y1="160" x2="240" y2="120" stroke="url(#blueGradient)" strokeWidth="3" opacity="0.3" strokeLinecap="round"/>
      <line x1="240" y1="120" x2="270" y2="80" stroke="url(#orangeGradient)" strokeWidth="3" opacity="0.3" strokeLinecap="round"/>
      
      <text x="200" y="340" fontFamily="Arial, sans-serif" fontSize="42" fontWeight="bold" textAnchor="middle" fill="#1e40af">
        Grow<tspan fill="#f97316">Together</tspan>
      </text>
 
    </svg>
  );
};

const Sidebar = () => {
  const { currentColor, activeMenu, setActiveMenu, screenSize } = useStateContext();

  const handleCloseSideBar = () => {
    if (activeMenu !== undefined && screenSize <= 900) {
      setActiveMenu(false);
    }
  };

  const activeLink = 'flex items-center gap-5 pl-4 pt-3 pb-2.5 rounded-lg text-white text-md m-2';
  const normalLink = 'flex items-center gap-5 pl-4 pt-3 pb-2.5 rounded-lg text-md text-gray-700 dark:text-gray-200 dark:hover:text-black hover:bg-light-gray m-2';

  return (
    <div className="ml-3 h-screen md:overflow-hidden overflow-auto md:hover:overflow-auto pb-10">
      {activeMenu && (
        <>
          <div className="flex flex-col items-center">
            <Link 
              to="/" 
              onClick={handleCloseSideBar} 
              className="w-full"
            >
              <FeedForwardLogo />
            </Link>
            <TooltipComponent content="Menu" position="BottomCenter">
              <button
                type="button"
                onClick={() => setActiveMenu(!activeMenu)}
                style={{ color: currentColor }}
                className="text-xl rounded-full p-3 hover:bg-light-gray mt-4 block md:hidden absolute top-4 right-4"
              >
                <MdOutlineCancel />
              </button>
            </TooltipComponent>
          </div>
          <div className="mt-10">
            {links.map((item) => (
              <div key={item.title}>
                <p className="text-gray-400 dark:text-gray-400 m-3 mt-4 uppercase">
                  {item.title}
                </p>
                {item.links.map((link) => (
                  <NavLink
                    to={`/${link.name}`}
                    key={link.name}
                    onClick={handleCloseSideBar}
                    style={({ isActive }) => ({
                      backgroundColor: isActive ? currentColor : '',
                    })}
                    className={({ isActive }) => (isActive ? activeLink : normalLink)}
                  >
                    {link.icon}
                    <span className="capitalize">{link.name}</span>
                  </NavLink>
                ))}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Sidebar;