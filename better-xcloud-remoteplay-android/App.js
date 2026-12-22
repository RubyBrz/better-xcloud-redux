import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, AppState, BackHandler, Linking, Pressable, StyleSheet, Text, ToastAndroid, View } from 'react-native';
import { WebView } from 'react-native-webview';
import { StatusBar, setStatusBarHidden } from 'expo-status-bar';
import * as ScreenOrientation from 'expo-screen-orientation';
import * as NavigationBar from 'expo-navigation-bar';
import { useKeepAwake } from 'expo-keep-awake';

import BX_SCRIPT from './src/bxScript';
import { START_URL, USER_AGENT, DEFAULTS, DEFAULTS_VERSION, EXTRA_CSS } from './src/config';

const TEXTS = {"es": ["Pulsa atrás otra vez para salir del juego", "No se pudo cargar xCloud. Revisa tu conexión."], "en": ["Press back again to exit the game", "Couldn't load xCloud. Check your connection."], "ca": ["Torna a prémer enrere per sortir del joc", "No s’ha pogut carregar xCloud. Comprova la connexió."], "cs": ["Dalším stisknutím Zpět hru ukončíte", "xCloud se nepodařilo načíst. Zkontrolujte připojení."], "da": ["Tryk tilbage igen for at afslutte spillet", "xCloud kunne ikke indlæses. Tjek din forbindelse."], "de": ["Erneut „Zurück“ drücken, um das Spiel zu verlassen", "xCloud konnte nicht geladen werden. Prüfe deine Verbindung."], "id": ["Tekan kembali sekali lagi untuk keluar dari game", "Gagal memuat xCloud. Periksa koneksi Anda."], "fr": ["Appuyez à nouveau sur retour pour quitter le jeu", "Impossible de charger xCloud. Vérifiez votre connexion."], "it": ["Premi di nuovo indietro per uscire dal gioco", "Impossibile caricare xCloud. Controlla la connessione."], "ja": ["もう一度戻るを押すとゲームを終了します", "xCloud を読み込めませんでした。接続を確認してください。"], "ko": ["뒤로 가기를 한 번 더 누르면 게임을 종료합니다", "xCloud를 불러올 수 없습니다. 연결을 확인하세요."], "pl": ["Naciśnij wstecz ponownie, aby wyjść z gry", "Nie udało się wczytać xCloud. Sprawdź połączenie."], "pt": ["Pressione voltar novamente para sair do jogo", "Não foi possível carregar o xCloud. Verifique sua conexão."], "ru": ["Нажмите «Назад» ещё раз, чтобы выйти из игры", "Не удалось загрузить xCloud. Проверьте подключение."], "th": ["กดย้อนกลับอีกครั้งเพื่อออกจากเกม", "โหลด xCloud ไม่ได้ ตรวจสอบการเชื่อมต่อของคุณ"], "tr": ["Oyundan çıkmak için tekrar geri basın", "xCloud yüklenemedi. Bağlantınızı kontrol edin."], "uk": ["Натисніть «Назад» ще раз, щоб вийти з гри", "Не вдалося завантажити xCloud. Перевірте з’єднання."], "vi": ["Nhấn quay lại lần nữa để thoát game", "Không tải được xCloud. Hãy kiểm tra kết nối."], "zh-CN": ["再按一次返回键退出游戏", "无法加载 xCloud。请检查网络连接。"], "zh-TW": ["再按一次返回鍵離開遊戲", "無法載入 xCloud。請檢查網路連線。"]};
const deviceTexts = () => {
  let loc = 'en';
  try { loc = Intl.DateTimeFormat().resolvedOptions().locale; } catch (e) {}
  if (/^zh.*(TW|HK|Hant)/i.test(loc)) return TEXTS['zh-TW'];
  const lang = loc.split('-')[0];
  return TEXTS[lang === 'zh' ? 'zh-CN' : lang] || TEXTS.en;
};


const WIDE_UI = `
(function () {
  window.__bxWideUI = true;
  var WIDE = 'width=1200, user-scalable=no, viewport-fit=cover';
  var NORMAL = 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover';
  function apply() {
    var head = document.head;
    if (!head) return;
    var playing = false;
    if (location.pathname.indexOf('/launch/') >= 0 && !document.querySelector('[data-testid="provisioning-loader-container"]')) {
      var video = document.querySelector('video[srcObject], #game-stream video, [data-testid="media-container"] video');
      playing = !!(video && video.videoWidth > 0);
    }
    var want = playing ? NORMAL : WIDE;
    var metas = document.querySelectorAll('meta[name="viewport"]');
    if (!metas.length) {
      var meta = document.createElement('meta');
      meta.name = 'viewport';
      head.appendChild(meta);
      metas = [meta];
    }
    for (var i = 0; i < metas.length; i++) if (metas[i].getAttribute('content') !== want) metas[i].setAttribute('content', want);
  }
  document.addEventListener('DOMContentLoaded', apply);
  setInterval(apply, 500);
  apply();
})();
`;

function buildInjection() {
  const preseed = !Object.keys(DEFAULTS).length ? '' :
    `try{var K='BxApp.defaults',V=${JSON.stringify(DEFAULTS_VERSION)};if(localStorage.getItem(K)!==V){` +
    `var cur={};try{cur=JSON.parse(localStorage.getItem('BetterXcloud')||'{}')||{}}catch(e){}` +
    `var D=${JSON.stringify(DEFAULTS)};for(var k in D){if(!(k in cur))cur[k]=D[k]}` +
    `localStorage.setItem('BetterXcloud',JSON.stringify(cur));localStorage.setItem(K,V)}}catch(e){}`;
  const css = !EXTRA_CSS ? '' :
    `try{var st=document.createElement('style');st.id='bxapp-extra';st.textContent=${JSON.stringify(EXTRA_CSS)};` +
    `if(window.__bxKeeper){window.__bxKeeper.add('bxapp-extra',st,'html')}else{(document.head||document.documentElement).appendChild(st)}}catch(e){}`;
  return `if(/(^|\\.)xbox\\.com$/.test(location.hostname)){\nwindow.__bxInjected=true;\n${preseed}\n${WIDE_UI}\n${BX_SCRIPT}\n${css}\n}\ntrue;`;
}

const HEALTH_CHECK =
  "try{window.ReactNativeWebView.postMessage(JSON.stringify({t:'bx',url:location.href," +
  "injected:!!window.__bxInjected,fab:!!document.getElementById('bx-floating-host')}))}catch(e){}true;";

const IN_STREAM = /\/launch\//;

const EXTERNAL_URL = /^https?:\/\/(?:[^/?#]*\.)?(?:github\.com|githubusercontent\.com)(?:[/?#:]|$)/i;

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
    setStatusBarHidden(true, 'none');
    try { await NavigationBar.setVisibilityAsync('hidden'); } catch (e) {}
  }, []);

  useEffect(() => {
    ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE).catch(() => {});
    goImmersive();
    const sub = NavigationBar.addVisibilityListener?.(({ visibility }) => {
      if (visibility === 'visible') setTimeout(goImmersive, 1500);
    });
    const appState = AppState.addEventListener('change', (state) => {
      if (state !== 'active') return;
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE).catch(() => {});
      goImmersive();
    });
    return () => { sub?.remove?.(); appState.remove(); };
  }, [goImmersive]);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (IN_STREAM.test(currentUrl.current)) {
        const now = Date.now();
        if (now - lastBack.current < 2000) { webRef.current?.goBack(); return true; }
        lastBack.current = now;
        ToastAndroid.show(deviceTexts()[0], ToastAndroid.SHORT);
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
          <Text style={styles.msg}>{deviceTexts()[1]}</Text>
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
            goImmersive();
          }}
          onShouldStartLoadWithRequest={(req) => {
            if (EXTERNAL_URL.test(req.url)) { Linking.openURL(req.url).catch(() => {}); return false; }
            return /^https?:/i.test(req.url) || req.url === 'about:blank';
          }}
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
