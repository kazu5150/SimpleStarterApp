import { useState, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

const quotes = [
  { text: "千里の道も一歩から", author: "老子" },
  { text: "失敗は成功のもと", author: "ことわざ" },
  { text: "継続は力なり", author: "ことわざ" },
  { text: "為せば成る、為さねば成らぬ何事も", author: "上杉鷹山" },
  { text: "人生は近くで見ると悲劇だが、遠くから見れば喜劇だ", author: "チャップリン" },
  { text: "今日できることを明日に延ばすな", author: "ベンジャミン・フランクリン" },
  { text: "夢は逃げない。逃げるのはいつも自分だ", author: "高橋歩" },
  { text: "行動は言葉よりも雄弁である", author: "リンカーン" },
  { text: "石の上にも三年", author: "ことわざ" },
  { text: "七転び八起き", author: "ことわざ" },
];

export default function App() {
  const [count, setCount] = useState<number>(0);
  const [quote, setQuote] = useState(quotes[0]);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // アニメーション用
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const bounceAnim = useRef(new Animated.Value(0)).current;

  // ボタンアニメーション
  const animateButton = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.9,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 3,
        tension: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  // カウンターアニメーション
  const animateCounter = () => {
    bounceAnim.setValue(0);
    Animated.spring(bounceAnim, {
      toValue: 1,
      friction: 3,
      tension: 100,
      useNativeDriver: true,
    }).start();
  };

  const handlePress = () => {
    setCount(count + 1);
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);

    animateButton();
    animateCounter();
  };

  const handleReset = () => {
    setCount(0);
    setQuote(quotes[0]);
    animateCounter();
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  // テーマカラー
  const theme = {
    background: isDarkMode ? '#1a1a2e' : '#fff',
    text: isDarkMode ? '#eee' : '#333',
    subText: isDarkMode ? '#aaa' : '#666',
    card: isDarkMode ? '#16213e' : '#f8f9fa',
    cardText: isDarkMode ? '#ddd' : '#444',
    button: isDarkMode ? '#e94560' : '#007AFF',
    resetButton: isDarkMode ? '#444' : '#ccc',
  };

  const counterScale = bounceAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [1, 1.3, 1],
  });

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* ダークモード切替ボタン */}
      <TouchableOpacity style={styles.themeToggle} onPress={toggleDarkMode}>
        <Text style={styles.themeToggleText}>{isDarkMode ? '☀️' : '🌙'}</Text>
      </TouchableOpacity>

      <Text style={[styles.greeting, { color: theme.text }]}>Hello, Kazu!</Text>

      <View style={[styles.quoteContainer, { backgroundColor: theme.card }]}>
        <Text style={[styles.quoteText, { color: theme.cardText }]}>
          "{quote.text}"
        </Text>
        <Text style={[styles.quoteAuthor, { color: theme.subText }]}>
          — {quote.author}
        </Text>
      </View>

      <Animated.Text
        style={[
          styles.counter,
          { color: theme.subText, transform: [{ scale: counterScale }] },
        ]}
      >
        Count: {count}
      </Animated.Text>

      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: theme.button }]}
          onPress={handlePress}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Next Quote!</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* リセットボタン */}
      <TouchableOpacity
        style={[styles.resetButton, { backgroundColor: theme.resetButton }]}
        onPress={handleReset}
      >
        <Text style={[styles.resetButtonText, { color: theme.text }]}>Reset</Text>
      </TouchableOpacity>

      <StatusBar style={isDarkMode ? 'light' : 'dark'} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  themeToggle: {
    position: 'absolute',
    top: 60,
    right: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(128,128,128,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  themeToggleText: {
    fontSize: 24,
  },
  greeting: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  quoteContainer: {
    padding: 20,
    borderRadius: 15,
    marginBottom: 30,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  quoteText: {
    fontSize: 18,
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 28,
  },
  quoteAuthor: {
    fontSize: 14,
    textAlign: 'right',
    marginTop: 10,
  },
  counter: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: 'bold',
  },
  button: {
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  resetButton: {
    marginTop: 15,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  resetButtonText: {
    fontSize: 14,
  },
});
