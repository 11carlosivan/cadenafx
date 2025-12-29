import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegistrationPage from './pages/RegistrationPage';
import PasswordRecoveryPage from './pages/PasswordRecoveryPage';
import UserSettingsPage from './pages/UserSettingsPage';
import EffectSetupDetailsPage from './pages/EffectSetupDetailsPage';
import AccountDeletionPage from './pages/AccountDeletionPage';
import UserProfilePage from './pages/UserProfilePage';
import MySetupsPage from './pages/MySetupsPage';
import SongPage from './pages/SongPage';
import AddSongSetupPage from './pages/AddSongSetupPage';
import HomePage from './pages/HomePage';
import UserSettingsPage2 from './pages/UserSettingsPage2';
import UserSettingsPage3 from './pages/UserSettingsPage3';
import UserSettingsPage4 from './pages/UserSettingsPage4';
import UserSettingsPage5 from './pages/UserSettingsPage5';
import EffectSetupDetailsPage2 from './pages/EffectSetupDetailsPage2';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegistrationPage />} />
        <Route path="/password-recovery" element={<PasswordRecoveryPage />} />
        <Route path="/settings" element={<UserSettingsPage />} />
        <Route path="/settings2" element={<UserSettingsPage2 />} />
        <Route path="/settings3" element={<UserSettingsPage3 />} />
        <Route path="/settings4" element={<UserSettingsPage4 />} />
        <Route path="/settings5" element={<UserSettingsPage5 />} />
        <Route path="/setup" element={<EffectSetupDetailsPage />} />
        <Route path="/setup2" element={<EffectSetupDetailsPage2 />} />
        <Route path="/delete-account" element={<AccountDeletionPage />} />
        <Route path="/profile" element={<UserProfilePage />} />
        <Route path="/my-setups" element={<MySetupsPage />} />
        <Route path="/song" element={<SongPage />} />
        <Route path="/add-setup" element={<AddSongSetupPage />} />
        <Route path="/home" element={<HomePage />} />
      </Routes>
    </Router>
  );
}

export default App;
