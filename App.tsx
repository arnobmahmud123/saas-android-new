import React, { useMemo, useRef, useState } from 'react';
import { ActivityIndicator, SafeAreaView, StatusBar, StyleSheet, Text, View } from 'react-native';
import Constants from 'expo-constants';
import { WebView } from 'react-native-webview';

export default function App() {
  const webRef = useRef<WebView>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const appUrl = useMemo(() => {
    const envUrl = process.env.EXPO_PUBLIC_APP_URL;
    const configUrl = Constants.expoConfig?.extra?.appUrl as string | undefined;
    const manifestUrl = (Constants as any)?.manifest2?.extra?.expoClient?.extra?.appUrl as string | undefined;
    const raw = (envUrl || configUrl || manifestUrl || 'https://atlasconsole-sigma.vercel.app').trim();
    if (raw.startsWith('http://') || raw.startsWith('https://')) return raw;
    return `https://${raw}`;
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" />
      <WebView
        ref={webRef}
        source={{ uri: appUrl }}
        javaScriptEnabled
        domStorageEnabled
        allowsBackForwardNavigationGestures
        pullToRefreshEnabled
        setSupportMultipleWindows={false}
        startInLoadingState
        onLoadEnd={() => setLoading(false)}
        onError={event => setLoadError(event.nativeEvent.description || 'Failed to load page')}
        renderLoading={() => (
          <View style={styles.loaderWrap}>
            <ActivityIndicator size="large" color="#6366f1" />
          </View>
        )}
      />
      {loading ? (
        <View pointerEvents="none" style={styles.overlay}>
          <ActivityIndicator size="large" color="#6366f1" />
        </View>
      ) : null}
      {loadError ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorTitle}>Load error</Text>
          <Text style={styles.errorText}>{loadError}</Text>
          <Text style={styles.errorText}>URL: {appUrl}</Text>
        </View>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#050b18'
  },
  loaderWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#050b18'
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(5,11,24,0.2)'
  },
  errorBox: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(248,113,113,0.5)',
    backgroundColor: 'rgba(127,29,29,0.9)',
    padding: 12
  },
  errorTitle: {
    color: '#fecaca',
    fontWeight: '700',
    marginBottom: 4
  },
  errorText: {
    color: '#fee2e2',
    fontSize: 12
  }
});
