import { useState, useEffect } from 'react';
import IPhone13Mini from '../imports/IPhone13Mini53/IPhone13Mini53';
import { HomeScreen } from './components/HomeScreen';
import { PasswordScreen } from './components/PasswordScreen';
import { ContractScreen } from './components/ContractScreen';
import { FaceValidationScreen } from './components/FaceValidationScreen';
import { FaceCaptureScreen } from './components/FaceCaptureScreen';
import { VerificationSuccessScreen } from './components/VerificationSuccessScreen';
import { DUICaptureScreen } from './components/DUICaptureScreen';
import { DUICapturedScreen } from './components/DUICapturedScreen';
import { DUIBothSidesCapturedScreen } from './components/DUIBothSidesCapturedScreen';
import { DocumentsVerifiedScreen } from './components/DocumentsVerifiedScreen';
import { PasswordCreationScreen } from './components/PasswordCreationScreen';
import { CompletionScreen } from './components/CompletionScreen';
import { FinalLoginScreen } from './components/FinalLoginScreen';
import { DashboardScreen } from './components/DashboardScreen';

type Screen = 'splash' | 'login' | 'password' | 'contract' | 'faceValidation' | 'faceCapture' | 'verificationSuccess' | 'duiCapture' | 'duiCaptured' | 'duiBothCaptured' | 'documentsVerified' | 'passwordCreation' | 'completion' | 'finalLogin' | 'dashboard';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [username, setUsername] = useState('');

  // Efecto para debuggear: te avisará en consola cada vez que cambies de pantalla
  useEffect(() => {
    console.log('📍 Pantalla actual:', currentScreen);
  }, [currentScreen]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentScreen('login');
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleContinue = (user: string) => {
    setUsername(user);
    setCurrentScreen('password');
  };

  const handleBack = () => {
    setCurrentScreen('login');
  };

  const handleLogin = () => {
    setCurrentScreen('contract');
  };

  const handleAcceptContract = () => {
    setCurrentScreen('faceValidation');
  };

  const handleStartFaceCapture = () => {
    setCurrentScreen('faceCapture');
  };

  const handleFaceCaptureComplete = () => {
    setCurrentScreen('verificationSuccess');
  };

  const handleCaptureDUI = () => {
    setCurrentScreen('duiCapture');
  };

  const handleDUIFrontCaptured = () => {
    setCurrentScreen('duiCaptured');
  };

  const handleDUIBackCaptured = () => {
    setCurrentScreen('duiBothCaptured');
  };

  const handleDocumentsVerified = () => {
    setCurrentScreen('documentsVerified');
  };

  const handlePasswordCreation = () => {
    setCurrentScreen('passwordCreation');
  };

  const handlePasswordComplete = () => {
    setCurrentScreen('completion');
  };

  const handleEnterApp = () => {
    setCurrentScreen('finalLogin');
  };

  const handleFinalLogin = () => {
    setCurrentScreen('dashboard');
  };

  return (
    <div className="size-full flex items-center justify-center bg-gray-900">
      <div className="w-[375px] h-[812px] overflow-hidden relative">
        {currentScreen === 'splash' && <IPhone13Mini />}
        {currentScreen === 'login' && <HomeScreen onContinue={handleContinue} />}
        {currentScreen === 'password' && <PasswordScreen username={username} onBack={handleBack} onLogin={handleLogin} />}
        {currentScreen === 'contract' && <ContractScreen onAccept={handleAcceptContract} />}
        {currentScreen === 'faceValidation' && <FaceValidationScreen onContinue={handleStartFaceCapture} />}
        {currentScreen === 'faceCapture' && <FaceCaptureScreen onContinue={handleFaceCaptureComplete} />}
        {currentScreen === 'verificationSuccess' && <VerificationSuccessScreen onCaptureDUI={handleCaptureDUI} />}
        {currentScreen === 'duiCapture' && <DUICaptureScreen onCapture={handleDUIFrontCaptured} />}
        {currentScreen === 'duiCaptured' && <DUICapturedScreen onCaptureBack={handleDUIBackCaptured} />}
        {currentScreen === 'duiBothCaptured' && <DUIBothSidesCapturedScreen onContinue={handleDocumentsVerified} />}
        {currentScreen === 'documentsVerified' && <DocumentsVerifiedScreen onCreatePassword={handlePasswordCreation} />}
        {currentScreen === 'passwordCreation' && <PasswordCreationScreen onComplete={handlePasswordComplete} />}
        {currentScreen === 'completion' && <CompletionScreen onEnterApp={handleEnterApp} />}
        {currentScreen === 'finalLogin' && <FinalLoginScreen onLogin={handleFinalLogin} />}
        {currentScreen === 'dashboard' && <DashboardScreen />}
      </div>
    </div>
  );
}
