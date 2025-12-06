import { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Animated,
} from 'react-native';

const quotes = [
  { text: '継続は力なり', author: '日本のことわざ' },
  { text: '失敗は成功のもと', author: '日本のことわざ' },
  { text: '七転び八起き', author: '日本のことわざ' },
  { text: '石の上にも三年', author: '日本のことわざ' },
  { text: '塵も積もれば山となる', author: '日本のことわざ' },
  { text: '急がば回れ', author: '日本のことわざ' },
  { text: '習うより慣れろ', author: '日本のことわざ' },
  { text: '百聞は一見に如かず', author: '日本のことわざ' },
];

type Props = {
  isDarkMode: boolean;
};

export default function QuoteScreen({ isDarkMode }: Props) {
  const [count, setCount] = useState(0);
  const [currentQuote, setCurrentQuote] = useState(quotes[0]);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const theme = {
    background: isDarkMode ? '#1a1a2e' : '#f5f5f5',
    card: isDarkMode ? '#16213e' : '#fff',
    text: isDarkMode ? '#eee' : '#333',
    subText: isDarkMode ? '#aaa' : '#666',
    accent: isDarkMode ? '#e94560' : '#007AFF',
  };

  const handlePress = () => {
    // ボタンアニメーション
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    // フェードアウト → 名言変更 → フェードイン
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 150,
      useNativeDriver: true,
    }).start(() => {
      setCount((prev) => prev + 1);
      const randomIndex = Math.floor(Math.random() * quotes.length);
      setCurrentQuote(quotes[randomIndex]);

      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }).start();
    });
  };

  const handleReset = () => {
    setCount(0);
    setCurrentQuote(quotes[0]);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.quoteCard, { backgroundColor: theme.card }]}>
        <Animated.View style={{ opacity: fadeAnim }}>
          <Text style={[styles.quoteText, { color: theme.text }]}>
            「{currentQuote.text}」
          </Text>
          <Text style={[styles.authorText, { color: theme.subText }]}>
            — {currentQuote.author}
          </Text>
        </Animated.View>
      </View>

      <Text style={[styles.countText, { color: theme.text }]}>
        タップ回数: {count}
      </Text>

      <View style={styles.buttonContainer}>
        <Animated.View style={{ transform: [{ scale: scaleAnim }], flex: 1 }}>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: theme.accent }]}
            onPress={handlePress}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>次の名言</Text>
          </TouchableOpacity>
        </Animated.View>

        <TouchableOpacity
          style={[styles.button, styles.resetButton]}
          onPress={handleReset}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>リセット</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  quoteCard: {
    padding: 30,
    borderRadius: 20,
    marginBottom: 30,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  quoteText: {
    fontSize: 24,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 36,
    marginBottom: 15,
  },
  authorText: {
    fontSize: 16,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  countText: {
    fontSize: 18,
    marginBottom: 30,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
  },
  button: {
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 12,
    alignItems: 'center',
  },
  resetButton: {
    backgroundColor: '#8E8E93',
    flex: 1,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
