import { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';

const GEMINI_API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;

type AnalysisResult = {
  summary: string;
  category: string;
  details: { label: string; value: string }[];
  suggestions: string[];
};

type Props = {
  isDarkMode: boolean;
};

export default function ImageAnalysisScreen({ isDarkMode }: Props) {
  const [image, setImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const theme = {
    background: isDarkMode ? '#1a1a2e' : '#f5f5f5',
    card: isDarkMode ? '#16213e' : '#fff',
    text: isDarkMode ? '#eee' : '#333',
    subText: isDarkMode ? '#aaa' : '#666',
    accent: isDarkMode ? '#e94560' : '#007AFF',
  };

  const pickImage = async (useCamera: boolean) => {
    const permissionResult = useCamera
      ? await ImagePicker.requestCameraPermissionsAsync()
      : await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert('権限エラー', 'カメラまたはライブラリへのアクセス権限が必要です');
      return;
    }

    const result = useCamera
      ? await ImagePicker.launchCameraAsync({
          mediaTypes: ['images'],
          allowsEditing: true,
          quality: 0.8,
          base64: true,
        })
      : await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ['images'],
          allowsEditing: true,
          quality: 0.8,
          base64: true,
        });

    if (!result.canceled && result.assets[0]) {
      setImage(result.assets[0].uri);
      setResult(null);
      analyzeImage(result.assets[0].base64!);
    }
  };

  const analyzeImage = async (base64Image: string) => {
    if (!GEMINI_API_KEY) {
      Alert.alert('エラー', 'Gemini APIキーが設定されていません');
      return;
    }

    setAnalyzing(true);

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `この画像を分析して、以下のJSON形式で日本語で回答してください。必ずJSONのみを返してください。

{
  "summary": "画像の簡潔な説明（1-2文）",
  "category": "カテゴリ（風景/食べ物/動物/人物/建物/植物/商品/乗り物/その他）",
  "details": [
    {"label": "特徴1の名前", "value": "特徴1の説明"},
    {"label": "特徴2の名前", "value": "特徴2の説明"},
    {"label": "特徴3の名前", "value": "特徴3の説明"}
  ],
  "suggestions": [
    "関連する豆知識やおすすめ1",
    "関連する豆知識やおすすめ2"
  ]
}`,
                  },
                  {
                    inlineData: {
                      mimeType: 'image/jpeg',
                      data: base64Image,
                    },
                  },
                ],
              },
            ],
          }),
        }
      );

      const data = await response.json();

      if (data.candidates && data.candidates[0]?.content?.parts[0]?.text) {
        const text = data.candidates[0].content.parts[0].text;
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]) as AnalysisResult;
          setResult(parsed);
        }
      } else {
        throw new Error('APIからの応答が不正です');
      }
    } catch (error) {
      console.error('Analysis error:', error);
      Alert.alert('エラー', '画像の分析に失敗しました');
    } finally {
      setAnalyzing(false);
    }
  };

  const reset = () => {
    setImage(null);
    setResult(null);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
      >
        {image ? (
          <View style={styles.imageContainer}>
            <Image source={{ uri: image }} style={styles.image} />
            {analyzing && (
              <View style={styles.loadingOverlay}>
                <ActivityIndicator size="large" color="#fff" />
                <Text style={styles.loadingText}>分析中...</Text>
              </View>
            )}
          </View>
        ) : (
          <View style={[styles.placeholder, { backgroundColor: theme.card }]}>
            <Text style={{ fontSize: 48 }}>📷</Text>
            <Text style={[styles.placeholderText, { color: theme.subText }]}>
              画像を撮影または選択してください
            </Text>
          </View>
        )}

        {result && (
          <View style={[styles.resultCard, { backgroundColor: theme.card }]}>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{result.category}</Text>
            </View>

            <Text style={[styles.summary, { color: theme.text }]}>
              {result.summary}
            </Text>

            <View style={styles.detailsSection}>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>
                詳細情報
              </Text>
              {result.details.map((detail, index) => (
                <View key={index} style={styles.detailRow}>
                  <Text style={[styles.detailLabel, { color: theme.accent }]}>
                    {detail.label}
                  </Text>
                  <Text style={[styles.detailValue, { color: theme.subText }]}>
                    {detail.value}
                  </Text>
                </View>
              ))}
            </View>

            <View style={styles.suggestionsSection}>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>
                豆知識・おすすめ
              </Text>
              {result.suggestions.map((suggestion, index) => (
                <Text
                  key={index}
                  style={[styles.suggestion, { color: theme.subText }]}
                >
                  • {suggestion}
                </Text>
              ))}
            </View>
          </View>
        )}
      </ScrollView>

      <View style={styles.buttonContainer}>
        {image ? (
          <TouchableOpacity
            style={[styles.button, styles.resetButton]}
            onPress={reset}
          >
            <Text style={styles.buttonText}>やり直す</Text>
          </TouchableOpacity>
        ) : (
          <>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: theme.accent }]}
              onPress={() => pickImage(true)}
            >
              <Text style={styles.buttonText}>撮影</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: '#34C759' }]}
              onPress={() => pickImage(false)}
            >
              <Text style={styles.buttonText}>ライブラリ</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
  },
  imageContainer: {
    borderRadius: 15,
    overflow: 'hidden',
    marginBottom: 20,
  },
  image: {
    width: '100%',
    height: 300,
    borderRadius: 15,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    color: '#fff',
    marginTop: 10,
    fontSize: 16,
  },
  placeholder: {
    height: 200,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  placeholderText: {
    marginTop: 10,
    fontSize: 16,
  },
  resultCard: {
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#007AFF',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 10,
  },
  categoryText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  summary: {
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 26,
    marginBottom: 20,
  },
  detailsSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },
  detailRow: {
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  detailValue: {
    fontSize: 14,
    marginTop: 2,
  },
  suggestionsSection: {},
  suggestion: {
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 5,
  },
  buttonContainer: {
    flexDirection: 'row',
    padding: 20,
    gap: 10,
  },
  button: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  resetButton: {
    backgroundColor: '#8E8E93',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
