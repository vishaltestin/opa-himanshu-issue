import React, { useState, useEffect } from 'react';

const AppleInstallPrompt = () => {
  const [showPrompt, setShowPrompt] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [deviceType, setDeviceType] = useState('ios'); // 'ios' or 'mac'

  useEffect(() => {
    const userAgent = window.navigator.userAgent.toLowerCase();

    // 1. Detect iPhone & older iPads
    const isMobileApple = /iphone|ipad|ipod/.test(userAgent);

    // 2. Detect Modern iPad (iPadOS 13+ requests desktop sites by default)
    const isModernIPad = 
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

    // 3. Detect macOS Safari
    // Must contain 'macintosh' and 'safari', but NOT 'chrome', 'crios', or 'edg'
    const isMacSafari = 
      /macintosh/.test(userAgent) && 
      /safari/.test(userAgent) && 
      !/chrome|crios|fxios|edg/.test(userAgent);

    // 4. Detect if already installed (Standalone mode)
    const isInstalled = 
      window.matchMedia('(display-mode: standalone)').matches || 
      window.navigator.standalone === true;

    // Combine checks
    if (isMobileApple || isModernIPad) {
      setShowPrompt(true);
      setDeviceType('ios');
    } else if (isMacSafari) {
      setShowPrompt(true);
      setDeviceType('mac');
    }

    setIsStandalone(isInstalled);
  }, []);

  // Hide if not an Apple target device, or if it's already installed
  if (!showPrompt || isStandalone) {
    return null; 
  }

  return (
    <div className="fixed min-[480px]:bottom-[40px] bottom-22 min-[480px]:right-[50px] right-5 z-9 flex flex-col gap-2.5 md:gap-1.5 md:flex-row items-end">
      
      {/* The Popover / Tooltip */}
      {showTooltip && (
        <div className="bg-white text-black p-4 rounded-xl shadow-2xl mb-3 max-w-xs border border-gray-200 animate-fade-in">
          <h3 className="font-bold text-lg mb-1">Install App</h3>
          {deviceType === 'ios' ? (
            <p className="text-sm text-gray-600">
              Open your browser <b>menu</b> and select <b>Add to Home Screen</b> to install this app
            </p>
          ) : (
            <p className="text-sm text-gray-600">
              Click <b>File</b> in the top menu bar (or the Share button) and select <b>Add to Dock</b> to install this app.
            </p>
          )}
        </div>
      )}
      
      {/* The Persistent App Icon Button */}
      <button 
        onClick={() => setShowTooltip(!showTooltip)}
        className="shadow-pulse-animate relative flex size-13 md:size-15 cursor-pointer items-center overflow-hidden rounded-full shadow-lg"
        aria-label="Install App"
      >
        <img src="/images/app-logo.webp" alt="Install App Icon" />
      </button>
      
    </div>
  );
};

export default AppleInstallPrompt;