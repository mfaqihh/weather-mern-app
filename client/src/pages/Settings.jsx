import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import SpotlightCard from '../components/SpotlightCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  User, 
  Mail, 
  Shield,
  Bell,
  Globe,
  Moon,
  Sun,
  Loader2,
  CheckCircle
} from 'lucide-react';
import { toast } from 'react-hot-toast';

/**
 * Settings - User settings and preferences
 */
const Settings = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('profile');
  const [saving, setSaving] = useState(false);
  
  const [profileData, setProfileData] = useState({
    username: user?.username || '',
    email: user?.email || '',
  });

  const [preferences, setPreferences] = useState({
    temperatureUnit: 'celsius',
    notifications: true,
    theme: 'dark',
  });

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      toast.success('Profile updated successfully!');
      setSaving(false);
    }, 1000);
  };

  const handlePreferencesUpdate = async (e) => {
    e.preventDefault();
    setSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      toast.success('Preferences saved!');
      setSaving(false);
    }, 1000);
  };

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'preferences', name: 'Preferences', icon: Globe },
    { id: 'security', name: 'Security', icon: Shield },
  ];

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-linear-to-b from-gray-900 via-gray-900 to-gray-800 pt-20 pb-12 px-4">
        {/* Background Effects */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              Settings
            </h1>
            <p className="text-gray-400">Manage your account and preferences</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Sidebar */}
            <div className="md:col-span-1">
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                        activeTab === tab.id
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-400 hover:bg-gray-700 hover:text-white'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{tab.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Content */}
            <div className="md:col-span-3">
              <SpotlightCard spotlightColor="rgba(168, 85, 247, 0.15)">
                {/* Profile Tab */}
                {activeTab === 'profile' && (
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <User className="w-6 h-6 text-blue-500" />
                      <h2 className="text-2xl font-bold text-white">Profile Information</h2>
                    </div>
                    
                    <form onSubmit={handleProfileUpdate} className="space-y-6">
                      <div className="flex items-center gap-6 mb-6">
                        <div className="w-20 h-20 rounded-full bg-linear-to-br from-blue-500 to-purple-500 flex items-center justify-center text-3xl font-bold text-white">
                          {user?.username?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm text-gray-400">Profile Picture</p>
                          <Button 
                            type="button" 
                            variant="outline" 
                            className="mt-2 bg-gray-700 hover:bg-gray-600 border-gray-600"
                          >
                            Change Photo
                          </Button>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="username" className="text-gray-300">Username</Label>
                        <Input
                          id="username"
                          value={profileData.username}
                          onChange={(e) => setProfileData({...profileData, username: e.target.value})}
                          className="bg-gray-800 border-gray-700 text-white"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-gray-300">Email</Label>
                        <div className="flex items-center gap-2">
                          <Mail className="w-5 h-5 text-gray-400" />
                          <Input
                            id="email"
                            type="email"
                            value={profileData.email}
                            onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                            className="bg-gray-800 border-gray-700 text-white"
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-2 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                        <CheckCircle className="w-5 h-5 text-blue-400" />
                        <p className="text-sm text-blue-300">Your email is verified</p>
                      </div>

                      <Button
                        type="submit"
                        disabled={saving}
                        className="w-full bg-blue-600 hover:bg-blue-700"
                      >
                        {saving ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Saving...
                          </>
                        ) : (
                          'Save Changes'
                        )}
                      </Button>
                    </form>
                  </div>
                )}

                {/* Preferences Tab */}
                {activeTab === 'preferences' && (
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <Globe className="w-6 h-6 text-blue-500" />
                      <h2 className="text-2xl font-bold text-white">Preferences</h2>
                    </div>

                    <form onSubmit={handlePreferencesUpdate} className="space-y-6">
                      <div className="space-y-4">
                        <Label className="text-gray-300">Temperature Unit</Label>
                        <div className="flex gap-3">
                          {['celsius', 'fahrenheit'].map((unit) => (
                            <button
                              key={unit}
                              type="button"
                              onClick={() => setPreferences({...preferences, temperatureUnit: unit})}
                              className={`flex-1 px-4 py-3 rounded-lg border transition-all ${
                                preferences.temperatureUnit === unit
                                  ? 'bg-blue-600 border-blue-500 text-white'
                                  : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-600'
                              }`}
                            >
                              {unit === 'celsius' ? '°C Celsius' : '°F Fahrenheit'}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <Label className="text-gray-300">Theme</Label>
                        <div className="flex gap-3">
                          {[
                            { id: 'dark', name: 'Dark', icon: Moon },
                            { id: 'light', name: 'Light', icon: Sun },
                          ].map((theme) => {
                            const Icon = theme.icon;
                            return (
                              <button
                                key={theme.id}
                                type="button"
                                onClick={() => setPreferences({...preferences, theme: theme.id})}
                                className={`flex-1 px-4 py-3 rounded-lg border transition-all flex items-center justify-center gap-2 ${
                                  preferences.theme === theme.id
                                    ? 'bg-blue-600 border-blue-500 text-white'
                                    : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-600'
                                }`}
                              >
                                <Icon className="w-4 h-4" />
                                {theme.name}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-gray-800 rounded-lg border border-gray-700">
                        <div className="flex items-center gap-3">
                          <Bell className="w-5 h-5 text-gray-400" />
                          <div>
                            <p className="text-white font-medium">Weather Notifications</p>
                            <p className="text-sm text-gray-400">Get alerts for severe weather</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setPreferences({...preferences, notifications: !preferences.notifications})}
                          className={`relative w-12 h-6 rounded-full transition-colors ${
                            preferences.notifications ? 'bg-blue-600' : 'bg-gray-600'
                          }`}
                        >
                          <div className={`absolute w-5 h-5 bg-white rounded-full top-0.5 transition-transform ${
                            preferences.notifications ? 'translate-x-6' : 'translate-x-0.5'
                          }`} />
                        </button>
                      </div>

                      <Button
                        type="submit"
                        disabled={saving}
                        className="w-full bg-blue-600 hover:bg-blue-700"
                      >
                        {saving ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Saving...
                          </>
                        ) : (
                          'Save Preferences'
                        )}
                      </Button>
                    </form>
                  </div>
                )}

                {/* Security Tab */}
                {activeTab === 'security' && (
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <Shield className="w-6 h-6 text-blue-500" />
                      <h2 className="text-2xl font-bold text-white">Security</h2>
                    </div>

                    <div className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="current-password" className="text-gray-300">Current Password</Label>
                        <Input
                          id="current-password"
                          type="password"
                          placeholder="••••••••"
                          className="bg-gray-800 border-gray-700 text-white"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="new-password" className="text-gray-300">New Password</Label>
                        <Input
                          id="new-password"
                          type="password"
                          placeholder="••••••••"
                          className="bg-gray-800 border-gray-700 text-white"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="confirm-password" className="text-gray-300">Confirm New Password</Label>
                        <Input
                          id="confirm-password"
                          type="password"
                          placeholder="••••••••"
                          className="bg-gray-800 border-gray-700 text-white"
                        />
                      </div>

                      <Button
                        type="button"
                        className="w-full bg-blue-600 hover:bg-blue-700"
                      >
                        Update Password
                      </Button>

                      <div className="pt-6 border-t border-gray-700">
                        <h3 className="text-lg font-semibold text-white mb-4">Danger Zone</h3>
                        <Button
                          type="button"
                          variant="destructive"
                          className="w-full bg-red-600 hover:bg-red-700"
                        >
                          Delete Account
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </SpotlightCard>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Settings;
