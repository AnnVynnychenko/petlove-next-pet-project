'use client';

import Logo from '@/components/Header/Logo';
import BurgerMenuBtn from '@/components/Header/BurgerMenu/BurgerMenuBtn';
import UserAvatar from '@/components/Header/UserAvatar';
import { useToggle } from '@/hooks/useToggle';
import BurgerMenu from '@/components/Header/BurgerMenu/BurgerMenu';
import { useFindPath } from '@/hooks/useFindPath';
import { useAuthStore } from '@/store/useAuthStore';
import { useState } from 'react';
import LogoutConfirmationModal from '@/components/Modals/LogoutConfirmationModal';

export default function Header() {
  const { isHome } = useFindPath();

  const { isOpen: isMenuOpen, toggle: toggleMenu } = useToggle(false);
  const isLoggedIn = useAuthStore(state => state.isLoggedIn);
  const {
    isOpen: isLogoutConfirmationModalOpen,
    toggle: toggleLogoutConfirmationModal,
  } = useToggle(false);

  function handleOpenLogoutModalFromMenu() {
    toggleMenu(false);
    toggleLogoutConfirmationModal(true);
  }

  const burgerClasses = isHome
    ? 'text-white hover:text-hoverBtn focus-visible:text-hoverBtn'
    : 'text-textMain hover:text-accent focus-visible:text-accent';

  const headerClasses = isHome
    ? 'mt-2.5 rounded-t-30 bg-accent pt-4.5 pb-4.5 px-5'
    : 'pt-6 pb-4';

  return (
    <header className={`relative ${headerClasses}`}>
      <div className="flex items-center justify-between min-h-10">
        <Logo
          textColor={isHome ? 'text-white' : undefined}
          heartStyles={isHome ? 'text-white' : 'text-accent'}
        />
        <div className="flex gap-3">
          {isLoggedIn && <UserAvatar />}
          <BurgerMenuBtn
            onClick={toggleMenu}
            isMenuOpen={isMenuOpen}
            burgerClasses={burgerClasses}
          />
        </div>
      </div>
      {isMenuOpen && (
        <BurgerMenu
          onClose={() => toggleMenu(false)}
          onLogoutRequest={handleOpenLogoutModalFromMenu}
        />
      )}
      {isLogoutConfirmationModalOpen && (
        <LogoutConfirmationModal
          onClose={() => toggleLogoutConfirmationModal(false)}
        />
      )}
    </header>
  );
}
