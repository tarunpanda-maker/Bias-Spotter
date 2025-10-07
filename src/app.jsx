import React, { useState } from 'react';
import { Brain, Mail, Phone, LogOut, Shield, X } from 'lucide-react';

const BiasSpotterAuth = () => {
  const [user, setUser] = useState(null);
  const [currentScreen, setCurrentScreen] = useState('login');
  const [loginMethod, setLoginMethod] = useState('email');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [agreeToPrivacy, setAgreeToPrivacy] = useState(false);
  const [isSignup, setIsSignup] = useState(true);
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);

  const handleLogin = () => {
    if (!agreeToPrivacy && isSignup) {
      alert('Please agree to the Privacy Policy to continue');
      return;
    }

    if (!password || password.length < 6) {
      alert('Password must be at least 6 characters');
      return;
    }

    if (loginMethod === 'email' && !email) {
      alert('Please enter your email');
      return;
    }

    if (loginMethod === 'phone' && !phone) {
      alert('Please enter your phone number');
      return;
    }

    const userData = {
      uid: 'demo-' + Date.now(),
      email: email || null,
      phone: phone || null,
      name: name || 'User',
      createdAt: new Date().toISOString()
    };
    
    setUser(userData);
    setCurrentScreen('welcome');
    console.log('✅ User Data (would be saved to Firebase):', userData);
  };

  const handleGoogleLogin = () => {
    const userData = {
      uid: 'google-demo-' + Date.now(),
      email: 'user@gmail.com',
      name: 'Google User',
      provider: 'google',
      createdAt: new Date().toISOString()
    };
    setUser(userData);
    setCurrentScreen('welcome');
    console.log('✅ Google User Data:', userData);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentScreen('login');
    setEmail('');
    setPhone('');
    setPassword('');
    setName('');
    setAgreeToPrivacy(false);
  };

  const PrivacyModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-purple-600" />
            <h2 className="text-2xl font-bold">Privacy Policy</h2>
          </div>
          <button onClick={() => setShowPrivacyPolicy(false)} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="space-y-4 text-sm text-gray-700">
          <div>
            <h3 className="font-semibold text-base mb-2">Data We Collect</h3>
            <ul className="list-disc ml-6 space-y-1">
              <li>Account information (email or phone number)</li>
              <li>Your name (optional)</li>
              <li>Quiz responses and purchase analysis</li>
              <li>Detected cognitive biases</li>
              <li>Usage timestamps</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-base mb-2">How We Use Your Data</h3>
            <ul className="list-disc ml-6 space-y-1">
              <li>Promotional purposes: Understanding user behavior</li>
              <li>Analytics: Aggregate statistics about bias patterns</li>
              <li>Service improvement: Enhancing the app based on usage</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-base mb-2">Data Protection</h3>
            <ul className="list-disc ml-6 space-y-1">
              <li>Stored securely with industry-standard encryption</li>
              <li>We will NEVER sell your personal information</li>
              <li>We will NEVER share your data without consent</li>
              <li>You can request data deletion anytime</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-base mb-2">Your Rights</h3>
            <ul className="list-disc ml-6 space-y-1">
              <li>Access your data at any time</li>
              <li>Request correction of your data</li>
              <li>Request account and data deletion</li>
              <li>Opt out of promotional communications</li>
            </ul>
          </div>
        </div>

        <button
          onClick={() => setShowPrivacyPolicy(false)}
          className="mt-6 w-full bg-purple-500 hover:bg-purple-600 text-white font-semibold py-3 rounded-lg"
        >
          Close
        </button>
      </div>
    </div>
  );

  // LOGIN SCREEN
  if (currentScreen === 'login') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 py-8 px-4 flex items-center justify-center">
        {showPrivacyPolicy && <PrivacyModal />}
        
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
          <div className="text-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mx-auto flex items-center justify-center mb-4">
              <Brain className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Bias Spotter</h1>
            <p className="text-gray-600">Smart shopping companion</p>
          </div>

          <div className="mb-6">
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setIsSignup(true)}
                className={'flex-1 py-2 rounded-lg font-semibold transition-colors ' + (isSignup ? 'bg-purple-500 text-white' : 'bg-gray-100 text-gray-600')}
              >
                Sign Up
              </button>
              <button
                onClick={() => setIsSignup(false)}
                className={'flex-1 py-2 rounded-lg font-semibold transition-colors ' + (!isSignup ? 'bg-purple-500 text-white' : 'bg-gray-100 text-gray-600')}
              >
                Login
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {isSignup && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Name (Optional)
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                />
              </div>
            )}

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setLoginMethod('email')}
                className={'flex-1 py-2 px-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ' + (loginMethod === 'email' ? 'bg-purple-100 text-purple-700 border-2 border-purple-500' : 'bg-gray-100 text-gray-600')}
              >
                <Mail className="w-4 h-4" />
                Email
              </button>
              <button
                type="button"
                onClick={() => setLoginMethod('phone')}
                className={'flex-1 py-2 px-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ' + (loginMethod === 'phone' ? 'bg-purple-100 text-purple-700 border-2 border-purple-500' : 'bg-gray-100 text-gray-600')}
              >
                <Phone className="w-4 h-4" />
                Phone
              </button>
            </div>

            {loginMethod === 'email' ? (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                />
              </div>
            ) : (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 234 567 8900"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                minLength={6}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
              />
            </div>

            {isSignup && (
              <div className="flex items-start gap-2">
                <input
                  type="checkbox"
                  id="privacy"
                  checked={agreeToPrivacy}
                  onChange={(e) => setAgreeToPrivacy(e.target.checked)}
                  className="mt-1"
                />
                <label htmlFor="privacy" className="text-sm text-gray-600">
                  I agree to the{' '}
                  <button
                    type="button"
                    onClick={() => setShowPrivacyPolicy(true)}
                    className="text-purple-600 hover:underline font-medium"
                  >
                    Privacy Policy
                  </button>
                  {' '}and understand my data will be used for promotional purposes only
                </label>
              </div>
            )}

            <button
              onClick={handleLogin}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-3 rounded-lg transition-colors"
            >
              {isSignup ? 'Create Account' : 'Login'}
            </button>
          </div>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Or continue with</span>
              </div>
            </div>

            <button
              onClick={handleGoogleLogin}
              className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium text-gray-700"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Sign {isSignup ? 'up' : 'in'} with Google
            </button>
          </div>

          <p className="mt-6 text-center text-xs text-gray-500">
            By continuing, you agree that your quiz data will be collected for service improvement
          </p>
        </div>
      </div>
    );
  }

  // WELCOME SCREEN
  if (currentScreen === 'welcome') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-gray-700">Welcome, {user?.name || 'User'}!</span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-white rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center space-y-4">
              <div className="text-6xl mb-4">✅</div>
              <h2 className="text-3xl font-bold text-gray-800">Authentication Demo Working!</h2>
              <p className="text-gray-600 text-lg">
                You are now logged in as: <strong>{user?.email || user?.phone || 'Demo User'}</strong>
              </p>
              
              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 text-left mt-6">
                <h3 className="font-semibold text-blue-900 mb-3">What Data Would Be Saved:</h3>
                <div className="bg-white rounded p-4 text-sm font-mono text-gray-700 overflow-x-auto">
                  <pre>{JSON.stringify(user, null, 2)}</pre>
                </div>
                <p className="text-sm text-blue-800 mt-3">
                  Open your browser console to see the full data structure that would be saved to Firebase!
                </p>
              </div>

              <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-6 text-left mt-6">
                <h3 className="font-semibold text-yellow-900 mb-3">Next Steps to Make This Real:</h3>
                <ol className="list-decimal ml-5 space-y-2 text-sm text-yellow-800">
                  <li>Create a Firebase project at firebase.google.com</li>
                  <li>Enable Email/Password and Phone authentication</li>
                  <li>Enable Google Sign-In provider</li>
                  <li>Create a Firestore database</li>
                  <li>Add Firebase config to your app</li>
                  <li>Replace demo functions with real Firebase calls</li>
                  <li>Deploy to Vercel</li>
                </ol>
              </div>

              <div className="flex gap-4 mt-8">
                <button
                  onClick={() => setCurrentScreen('quiz')}
                  className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-4 rounded-lg transition-all transform hover:scale-105"
                >
                  Start Bias Analysis →
                </button>
                <button
                  onClick={handleLogout}
                  className="px-6 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-white rounded-lg p-4 text-sm text-gray-600">
            <p className="font-semibold mb-2">Demo Features Working:</p>
            <ul className="list-disc ml-5 space-y-1">
              <li>✅ Email & Phone login options</li>
              <li>✅ Google Sign-In button</li>
              <li>✅ Privacy Policy modal</li>
              <li>✅ User data structure</li>
              <li>✅ Logout functionality</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  // QUIZ SCREEN
  if (currentScreen === 'quiz') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-gray-700">Bias Analysis</span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-white rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="text-6xl mb-6">🎯</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Quiz Integration Ready!</h2>
            <p className="text-gray-600 mb-6 text-lg">
              The full bias detection quiz will be integrated here.
            </p>
            
            <div className="bg-green-50 border-2 border-green-200 rounded-lg p-6 mb-6">
              <p className="text-green-800 font-semibold mb-2">✅ User authenticated as: {user?.name}</p>
              <p className="text-sm text-green-700">
                All quiz responses would be saved to Firebase with user ID: {user?.uid}
              </p>
            </div>

            <div className="bg-purple-50 border-2 border-purple-200 rounded-lg p-6 text-left">
              <h3 className="font-semibold text-purple-900 mb-3">What happens when Firebase is connected:</h3>
              <ol className="list-decimal ml-5 space-y-2 text-sm text-purple-800">
                <li>User takes the bias detection quiz</li>
                <li>All answers are saved with their user ID</li>
                <li>Detected biases are logged to Firestore</li>
                <li>You can export all data to CSV/Excel</li>
                <li>View analytics dashboard of all users</li>
              </ol>
            </div>

            <div className="flex gap-4 mt-8">
              <button
                onClick={() => setCurrentScreen('welcome')}
                className="flex-1 border-2 border-purple-500 text-purple-600 hover:bg-purple-50 font-semibold py-3 rounded-lg transition-colors"
              >
                ← Back to Welcome
              </button>
              <button
                onClick={handleLogout}
                className="px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default BiasSpotterAuth;