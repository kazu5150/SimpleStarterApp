import { useState } from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import QuoteScreen from './screens/QuoteScreen';
import ImageAnalysisScreen from './screens/ImageAnalysisScreen';

type TabType = 'quote' | 'analysis';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('quote');

  const theme = {
    background: isDarkMode ? '#1a1a2e' : '#f5f5f5',
    card: isDarkMode ? '#16213e' : '#fff',
    text: isDarkMode ? '#eee' : '#333',
    tabBar: isDarkMode ? '#0f0f1a' : '#fff',
    tabBarBorder: isDarkMode ? '#2a2a4a' : '#e0e0e0',
    accent: isDarkMode ? '#e94560' : '#007AFF',
    inactive: isDarkMode ? '#666' : '#999',
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />

      {/* ヘッダー */}
      <View style={[styles.header, { backgroundColor: theme.background }]}>
        <Text style={[styles.title, { color: theme.text }]}>SimpleApp</Text>
        <TouchableOpacity
          style={styles.themeToggle}
          onPress={() => setIsDarkMode(!isDarkMode)}
        >
          <Text style={styles.themeToggleText}>{isDarkMode ? '☀️' : '🌙'}</Text>
        </TouchableOpacity>
      </View>

      {/* コンテンツ */}
      <View style={styles.content}>
        {activeTab === 'quote' ? (
          <QuoteScreen isDarkMode={isDarkMode} />
        ) : (
          <ImageAnalysisScreen isDarkMode={isDarkMode} />
        )}
      </View>

      {/* カスタムタブバー */}
      <View style={[styles.tabBar, { backgroundColor: theme.tabBar, borderTopColor: theme.tabBarBorder }]}>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => setActiveTab('quote')}
        >
          <Text style={styles.tabIcon}>💬</Text>
          <Text style={[
            styles.tabLabel,
            { color: activeTab === 'quote' ? theme.accent : theme.inactive }
          ]}>
            名言
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => setActiveTab('analysis')}
        >
          <Text style={styles.tabIcon}>📷</Text>
          <Text style={[
            styles.tabLabel,
            { color: activeTab === 'analysis' ? theme.accent : theme.inactive }
          ]}>
            AI分析
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  themeToggle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(128,128,128,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  themeToggleText: {
    fontSize: 20,
  },
  content: {
    flex: 1,
  },
  tabBar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    paddingBottom: 30,
    paddingTop: 10,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
});
