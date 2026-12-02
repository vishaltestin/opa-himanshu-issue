export const JumpingBarsLoader = () => {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-105px)] custom-min-height bg-white">
      <style>{`
        @keyframes jumping-bar {
          0%, 80%, 100% {
            opacity: 0.75;
            box-shadow: 0 0 var(--bar-color);
            height: 32px;
          }
          40% {
            opacity: 1;
            box-shadow: 0 -8px var(--bar-color);
            height: 40px;
          }
        }

        .bar-container div {
          width: 13.6px;
          height: 32px;
          animation: jumping-bar 0.8s infinite ease-in-out;
        }

        /* Left Bar - Green */
        .bar-container div:nth-child(1) {
          --bar-color: #8ab644;
          background-color: #8ab644;
          animation-delay: 0s;
          border-radius: 3px;
        }

        /* Middle Bar - Black/White */
        .bar-container div:nth-child(3) {
          --bar-color: #000000;
          background-color: #000000;
          animation-delay: 0.16s;
          border-radius: 3px;
        }

        /* Right Bar - Orange */
        .bar-container div:nth-child(2) {
          --bar-color: #f36c42;
          background-color: #f36c42;
          animation-delay: 0.32s;
          border-radius: 3px;
        }
      `}</style>

      <div className="bar-container flex items-center gap-[6.4px]">
        <div />
        <div />
        <div />
      </div>
    </div>
  );
};
