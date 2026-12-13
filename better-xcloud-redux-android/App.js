import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, BackHandler, Pressable, StyleSheet, Text, ToastAndroid, View } from 'react-native';
import { WebView } from 'react-native-webview';
import { StatusBar } from 'expo-status-bar';
import * as ScreenOrientation from 'expo-screen-orientation';
import * as NavigationBar from 'expo-navigation-bar';
import { useKeepAwake } from 'expo-keep-awake';

import BX_SCRIPT from './src/bxScript';
import { START_URL, USER_AGENT, DEFAULTS, DEFAULTS_VERSION, EXTRA_CSS } from './src/config';

function buildInjection() {
  const preseed = !Object.keys(DEFAULTS).length ? '' :
    `try{var K='BxApp.defaults',V=${JSON.stringify(DEFAULTS_VERSION)};if(localStorage.getItem(K)!==V){` +
    `var cur={};try{cur=JSON.parse(localStorage.getItem('BetterXcloud')||'{}')||{}}catch(e){}` +
    `var D=${JSON.stringify(DEFAULTS)};for(var k in D){if(!(k in cur))cur[k]=D[k]}` +
    `localStorage.setItem('BetterXcloud',JSON.stringify(cur));localStorage.setItem(K,V)}}catch(e){}`;
  const css = !EXTRA_CSS ? '' :
    `try{var st=document.createElement('style');st.id='bxapp-extra';st.textContent=${JSON.stringify(EXTRA_CSS)};` +
    `if(window.__bxKeeper){window.__bxKeeper.add('bxapp-extra',st,'html')}else{(document.head||document.documentElement).appendChild(st)}}catch(e){}`;
  return `if(/(^|\\.)xbox\\.com$/.test(location.hostname)){\nwindow.__bxInjected=true;\n${preseed}\n${BX_SCRIPT}\n${css}\n}\ntrue;`;
}

const HEALTH_CHECK =
  "try{window.ReactNativeWebView.postMessage(JSON.stringify({t:'bx',url:location.href," +
  "injected:!!window.__bxInjected,fab:!!document.getElementById('bx-floating-host')}))}catch(e){}true;";

const IN_STREAM = /\/play\/launch\//;

export default function App() {
  useKeepAwake();

  const webRef = useRef(null);
  const canGoBack = useRef(false);
  const currentUrl = useRef(START_URL);
  const lastBack = useRef(0);
  const healTries = useRef(0);
  const healTimer = useRef(null);

  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const injection = useMemo(buildInjection, []);

  const goImmersive = useCallback(async () => {
    try { await NavigationBar.setVisibilityAsync('hidden'); } catch (e) {}
  }, []);

  useEffect(() => {
    ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE).catch(() => {});
    goImmersive();
    const sub = NavigationBar.addVisibilityListener?.(({ visibility }) => {
      if (visibility === 'visible') setTimeout(goImmersive, 1500);
    });
    return () => sub?.remove?.();
  }, [goImmersive]);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (IN_STREAM.test(currentUrl.current)) {
        const now = Date.now();
        if (now - lastBack.current < 2000) { webRef.current?.goBack(); return true; }
        lastBack.current = now;
        ToastAndroid.show('Pulsa atrás otra vez para salir del juego', ToastAndroid.SHORT);
        return true;
      }
      if (canGoBack.current) { webRef.current?.goBack(); return true; }
      return false;
    });
    return () => sub.remove();
  }, []);

  const onLoadEndHealth = useCallback((url) => {
    clearTimeout(healTimer.current);
    if (!/^https:\/\/play\.xbox\.com\//.test(url || '') || IN_STREAM.test(url)) return;
    healTimer.current = setTimeout(() => webRef.current?.injectJavaScript(HEALTH_CHECK), 6000);
  }, []);

  const onMessage = useCallback((e) => {
    try {
      const m = JSON.parse(e.nativeEvent.data);
      if (m?.t !== 'bx' || IN_STREAM.test(m.url || '')) return;
      if (m.injected && m.fab) { healTries.current = 0; return; }
      if (healTries.current < 2) {
        healTries.current += 1;
        webRef.current?.reload();
      }
    } catch (err) {}
  }, []);

  const reload = useCallback(() => {
    setFailed(false);
    setLoading(true);
    setReloadKey((k) => k + 1);
  }, []);

  return (
    <View style={styles.root}>
      <StatusBar hidden />
      {failed ? (
        <View style={styles.center}>
          <Text style={styles.msg}>No se pudo cargar xCloud. Revisa tu conexión.</Text>
          <Pressable style={styles.btn} onPress={reload}>
            <Text style={styles.btnText}>Reintentar</Text>
          </Pressable>
        </View>
      ) : (
        <WebView
          key={reloadKey}
          ref={webRef}
          style={styles.web}
          source={{ uri: START_URL }}
          userAgent={USER_AGENT}
          injectedJavaScriptBeforeContentLoaded={injection}
          injectedJavaScriptBeforeContentLoadedForMainFrameOnly
          javaScriptEnabled
          domStorageEnabled
          cacheEnabled
          thirdPartyCookiesEnabled
          sharedCookiesEnabled
          mediaPlaybackRequiresUserAction={false}
          allowsInlineMediaPlayback
          allowsFullscreenVideo
          setSupportMultipleWindows={false}
          androidLayerType="hardware"
          overScrollMode="never"
          setBuiltInZoomControls={false}
          setDisplayZoomControls={false}
          textZoom={100}
          allowFileAccess={false}
          geolocationEnabled={false}
          webviewDebuggingEnabled={__DEV__}
          onNavigationStateChange={(nav) => {
            canGoBack.current = nav.canGoBack;
            currentUrl.current = nav.url || currentUrl.current;
          }}
          onShouldStartLoadWithRequest={(req) => /^https?:/i.test(req.url) || req.url === 'about:blank'}
          onMessage={onMessage}
          onLoadEnd={(ev) => { setLoading(false); onLoadEndHealth(ev?.nativeEvent?.url); }}
          onError={() => setFailed(true)}
          onRenderProcessGone={reload}
          onContentProcessDidTerminate={reload}
        />
      )}
      {loading && !failed && (
        <View style={styles.overlay} pointerEvents="none">
          <ActivityIndicator size="large" color="#107C10" />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#000' },
  web: { flex: 1, backgroundColor: '#000' },
  overlay: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center', backgroundColor: '#000' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  msg: { color: '#fff', fontSize: 16, marginBottom: 16, textAlign: 'center' },
  btn: { backgroundColor: '#107C10', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 8 },
  btnText: { color: '#fff', fontWeight: '700' },
});
