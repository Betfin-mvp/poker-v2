import React, { useEffect, useState, useRef } from 'react';
import styled, { keyframes } from 'styled-components';

const StyledLoadingScreen = styled.div`
  width: 100%;
  height: 100vh;
  overflow: hidden;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: black;
`;

const BackgroundVideo = styled.video`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 0;
`;

const FrostedOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  backdrop-filter: blur(2px) brightness(0.7);
  background: rgba(0, 0, 0, 0.3);
`;

const LoaderWrapper = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`;

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const GlowingSpinner = styled.div`
  border: 8px solid rgba(255, 255, 255, 0.1);
  border-top: 8px solid #00ffff;
  border-radius: 50%;
  width: 80px;
  height: 80px;
  animation: ${spin} 1.2s linear infinite;
  box-shadow: 0 0 20px #00ffff, 0 0 40px #00ffff66;
`;

const LoadingText = styled.div`
  margin-top: 20px;
  color: white;
  font-size: 18px;
  font-weight: 500;
  letter-spacing: 1px;
  text-shadow: 0 0 10px #00ffff44;
`;

const fillWidth = keyframes`
  0% { width: 0%; box-shadow: 0 0 6px #00ffff44; }
  50% { width: 60%; box-shadow: 0 0 14px #00ffff66; }
  100% { width: 100%; box-shadow: 0 0 18px #00ffff88; }
`;

const LoadingBarOuter = styled.div`
  width: 260px;
  height: 10px;
  background: rgba(255,255,255,0.06);
  border-radius: 10px;
  margin-top: 12px;
  overflow: hidden;
  box-shadow: 0 0 12px #00ffff33 inset;
`;

const LoadingBarInner = styled.div`
  width: 0%;
  height: 100%;
  background: linear-gradient(90deg, rgba(0,255,255,0.15), #00ffff, rgba(0,255,255,0.15));
  border-radius: 10px;
  box-shadow: 0 0 6px #00ffff44;
  transform-origin: left center;
  /* by default we use transition for a single long fill; if loop is requested we'll apply the keyframes animation inline */
  transition: width var(--fill-duration, 180s) linear;
`;

const LoadingScreen = ({ fillSeconds = 150, loop = false }) => {
  const [mounted, setMounted] = useState(false);
  const keyframeNameRef = useRef(null);
  const styleElRef = useRef(null);

  useEffect(() => {
    const id = setTimeout(() => setMounted(true), 50);
    return () => {
      clearTimeout(id);
      }
  }, []);

  const outerStyle = {
    '--fill-duration': `${fillSeconds}s`
  };

  const innerAnimationStyle = loop
    ? { animation: `${fillWidth} ${fillSeconds}s linear infinite` }
    : { width: mounted ? '100%' : '0%' };

  useEffect(() => {
    if (loop) return;
    const uid = Math.random().toString(36).slice(2, 9);
    const name = `fillRandom_${uid}`;
    keyframeNameRef.current = name;

    const targetPercent = Math.floor(Math.random() * (95 - 65 + 1)) + 65;
    const timeAtTarget = Math.floor(Math.random() * (85 - 40 + 1)) + 40;

    const keyframes = `@keyframes ${name} {\n  0% { width: 0%; box-shadow: 0 0 6px #00ffff44; }\n  ${timeAtTarget}% { width: ${targetPercent}%; box-shadow: 0 0 14px #00ffff66; }\n  100% { width: 100%; box-shadow: 0 0 18px #00ffff88; }\n}`;

    const style = document.createElement('style');
    style.id = `style_${name}`;
    style.innerHTML = keyframes;
    document.head.appendChild(style);
    styleElRef.current = style;

    return () => {
      if (styleElRef.current && styleElRef.current.parentNode) {
        styleElRef.current.parentNode.removeChild(styleElRef.current);
        styleElRef.current = null;
      }
    };
  }, [loop, mounted]);

  const nonLinearStyle = !loop && mounted && keyframeNameRef.current
    ? { animation: `${keyframeNameRef.current} ${fillSeconds}s linear forwards` }
    : {};

  return (
    <StyledLoadingScreen>
      <BackgroundVideo
      autoPlay
      muted
      loop
      playsInline
      src="https://d1i6zd1p5d75mw.cloudfront.net/images/s/headervideo/1/3306010965.mp4"
      type="video/mp4"
    />
      <FrostedOverlay />
      <LoaderWrapper>
        <GlowingSpinner />
        <LoadingText>Loading experience...</LoadingText>
        <LoadingBarOuter style={outerStyle}>
          <LoadingBarInner style={{ ...innerAnimationStyle, ...nonLinearStyle }} />
        </LoadingBarOuter>
      </LoaderWrapper>
    </StyledLoadingScreen>
  );
};

export default LoadingScreen;
