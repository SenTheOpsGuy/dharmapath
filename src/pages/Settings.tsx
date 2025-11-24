import { useState } from 'react';
import { Moon, Sun, Bell, Volume2, Download } from 'lucide-react';
import { useSettingsStore } from '../store/settingsStore';
import { useNotificationPermission } from '../hooks/useNotifications';
import Card, { CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function Settings() {
  const { preferences, updatePreferences, toggleDarkMode, toggleAudio } = useSettingsStore();
  const { permission, request: requestNotifications } = useNotificationPermission();

  const handleExportData = () => {
    const data = {
      preferences,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dharmapath-settings-${Date.now()}.json`;
    a.click();
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
        Settings
      </h1>

      <div className="space-y-6">
        {/* Appearance */}
        <Card variant="elevated" padding="lg">
          <CardHeader>
            <CardTitle>Appearance</CardTitle>
            <CardDescription>Customize your visual experience</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {preferences.dark_mode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Dark Mode</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {preferences.dark_mode ? 'Enabled' : 'Disabled'}
                  </p>
                </div>
              </div>
              <Button variant="outline" onClick={toggleDarkMode}>
                Toggle
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card variant="elevated" padding="lg">
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>Manage ritual reminders and alerts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5" />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Push Notifications</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Status: {permission}
                    </p>
                  </div>
                </div>
                {permission === 'default' && (
                  <Button variant="primary" onClick={requestNotifications}>
                    Enable
                  </Button>
                )}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Ritual Reminders</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {preferences.notifications_enabled ? 'Enabled' : 'Disabled'}
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => updatePreferences({ notifications_enabled: !preferences.notifications_enabled })}
                >
                  Toggle
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Audio */}
        <Card variant="elevated" padding="lg">
          <CardHeader>
            <CardTitle>Audio</CardTitle>
            <CardDescription>Control sound and music playback</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Volume2 className="w-5 h-5" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Audio Playback</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {preferences.audio_enabled ? 'Enabled' : 'Disabled'}
                  </p>
                </div>
              </div>
              <Button variant="outline" onClick={toggleAudio}>
                Toggle
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Data */}
        <Card variant="elevated" padding="lg">
          <CardHeader>
            <CardTitle>Data</CardTitle>
            <CardDescription>Manage your data and preferences</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button variant="outline" fullWidth onClick={handleExportData}>
                <Download className="w-5 h-5 mr-2" />
                Export Settings
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
