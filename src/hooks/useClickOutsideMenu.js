import { useEffect, useRef } from 'react';

export function useClickOutsideMenu(wrapperRef, closeMenu) {
  const callbackRef = useRef(closeMenu);

  useEffect(() => {
    callbackRef.current = closeMenu;
  }, [closeMenu]);

  useEffect(() => {
    function handleClickOutside(evt) {
      if (!wrapperRef.current?.contains(evt.target)) {
        callbackRef.current?.();
      }
    }

    document.addEventListener('pointerdown', handleClickOutside);
    return () => {
      document.removeEventListener('pointerdown', handleClickOutside);
    };
  }, [wrapperRef]);
}
