import React, { useEffect, useState } from 'react';
import { AiOutlineMenu } from 'react-icons/ai';
import { FiShoppingCart } from 'react-icons/fi';
import { BsChatLeft } from 'react-icons/bs';
import { RiNotification3Line } from 'react-icons/ri';
import { MdKeyboardArrowDown } from 'react-icons/md';
import { TooltipComponent } from '@syncfusion/ej2-react-popups';

import avatar from '../data/utilisateur.png';
import { Cart, Chat, Notification, UserProfile } from '.';
import { useStateContext } from '../contexts/ContextProvider';

const NavButton = ({ title, customFunc, icon, color, dotColor }) => (
  <TooltipComponent content={title} position="BottomCenter">
    <button
      type="button"
      onClick={() => customFunc()}
      style={{ color }}
      className="relative text-xl rounded-full p-3 hover:bg-light-gray"
    >
      <span
        style={{ background: dotColor }}
        className="absolute inline-flex rounded-full h-2 w-2 right-2 top-2"
      />
      {icon}
    </button>
  </TooltipComponent>
);

const Navbar = () => {
  const { currentColor, activeMenu, setActiveMenu, handleClick, isClicked, setScreenSize, screenSize } = useStateContext();

  const [user, setUser] = useState(null);
  const [userDisplayName, setUserDisplayName] = useState('User');

  useEffect(() => {
    const handleResize = () => setScreenSize(window.innerWidth);
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, [setScreenSize]);

  useEffect(() => {
    if (screenSize <= 900) setActiveMenu(false);
    else setActiveMenu(true);
  }, [screenSize, setActiveMenu]);

  // useEffect séparé pour charger les données utilisateur
  useEffect(() => {
    const loadUserData = () => {
      try {
        const storedUser = localStorage.getItem('user');
        const role = localStorage.getItem('role');
        
        console.log("=== Navbar - Données utilisateur ===");
        console.log("Stored user:", storedUser);
        console.log("Role:", role);

        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          setUser(parsedUser);
          
          // Déterminer le nom d'affichage
          let displayName = 'User';
          if (parsedUser.firstName) {
            displayName = parsedUser.firstName;
          } else if (parsedUser.email) {
            displayName = parsedUser.email.split('@')[0];
          }
          
          setUserDisplayName(displayName);
          console.log("Display name set to:", displayName);
        } else {
          // Si pas de données utilisateur stockées, essayer de récupérer depuis le token
          const token = localStorage.getItem('token');
          if (token) {
            try {
              const decoded = jwtDecode(token);
              const fallbackUser = {
                email: decoded.sub,
                firstName: decoded.sub.split('@')[0],
                role: role
              };
              setUser(fallbackUser);
              setUserDisplayName(fallbackUser.firstName);
              
              // Sauvegarder pour la prochaine fois
              localStorage.setItem('user', JSON.stringify(fallbackUser));
            } catch (error) {
              console.error("Erreur lors du décodage du token:", error);
            }
          }
        }
      } catch (error) {
        console.error("Erreur lors du chargement des données utilisateur:", error);
      }
    };

    loadUserData();
  }, []); // Exécuter une seule fois au montage

  const handleActiveMenu = () => setActiveMenu(!activeMenu);

  return (
    <div className="flex justify-between p-2 md:ml-6 md:mr-6 relative">
      <NavButton 
        title="Menu" 
        customFunc={handleActiveMenu} 
        color={currentColor} 
        icon={<AiOutlineMenu />} 
      />

      <div className="flex">
        <NavButton 
          title="Notification" 
          dotColor="rgb(254, 201, 15)" 
          customFunc={() => handleClick('notification')} 
          color={currentColor} 
          icon={<RiNotification3Line />} 
        />
        
        <TooltipComponent content="Profile" position="BottomCenter">
          <div
            className="flex items-center gap-2 cursor-pointer p-1 pr-6 hover:bg-light-gray rounded-lg"
            onClick={() => handleClick('userProfile')}
          >
            <img 
              className="rounded-full w-8 h-8" 
              src={avatar} 
              alt="user-profile" 
            />
            <p>
              <span className="text-gray-400 text-14">Hi,</span>{' '}
              <span className="text-gray-400 font-bold ml-1 text-14">
                {userDisplayName}
              </span>
            </p>
            <MdKeyboardArrowDown className="text-gray-400 text-14" />
          </div>
        </TooltipComponent>

        {isClicked.cart && <Cart />}
        {isClicked.chat && <Chat />}
        {isClicked.notification && <Notification />}
        {isClicked.userProfile && <UserProfile />}
      </div>
    </div>
  );
};

export default Navbar;