import { useMemo, useState, useEffect, useRef } from "react";
import { BrowserRouter, Routes, Route, NavLink, useNavigate, useLocation, Navigate } from "react-router-dom";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      webview: any;
    }
  }
}

type LinkItem = { label: string; href: string };
const LINKS = {
  si: [
    { label: "График", href: "https://gks11beeline.netlify.app/" },
    { label: "Ключи от ТКД", href: "https://script.google.com/macros/s/AKfycbzogHDbKKTJMMXIPTocRd_0pbcBz3W7L3x4L1W7-LVymdcyaWtYfpnh4mGMzkjv8Tbr/exec" },
    { label: "Долги по Договорам", href: "https://docs.google.com/spreadsheets/d/1x_viBnGjuiZc5x8doxtXbdx43SxusDuGBowFnOmT9TY/edit#gid=1384100435" },
    { label: "Подача данных Коммутаторы", href: "https://docs.google.com/forms/d/e/1FAIpQLSfT5sBFrRZzVX7hlaPoEPZd7YBWjV0YLOrpvXxc9SdQaHwlWA/viewform" },
    { label: "Завести Продажу", href: "https://partnerweb.beeline.ru/" },
    { label: "Ключи от домофона", href: "https://t.me/DomoKeyBot" },
  ],
  aup: [
    { label: "АО 1.1", href: "https://docs.google.com/spreadsheets/d/1QDlI5D57K5ewh2Ao-LOYvJP2ext6ROKLB1xGn4PdlcA/edit#gid=0" },
    { label: "Рабочий стол", href: "https://docs.google.com/spreadsheets/d/15nwERRF4j87HRHChzY2VH06ItasP92Jph1m-070kf1E/edit#gid=0" },
    { label: "Данные PartnerWeb", href: "https://docs.google.com/spreadsheets/d/1n-Ur_i7zf23T-78myZWKHNkca0Y4qgTjclaryNTe5bs/edit?gid=430194426#gid=430194426" },
    { label: "Информация по коммутаторам", href: "https://docs.google.com/spreadsheets/d/1SnRDhHsCB2t3lbfQtkK0-YRT9O3wWTNT_UJaGW2Gook/edit?gid=1320999918#gid=1320999918" },
    { label: "Контроль ЛЗ 24ч", href: "https://docs.google.com/spreadsheets/d/1OENmnDKoh9vbgqUth-3twH8DcqD_cBAq5aWkW-wEuY/edit?gid=567091246#gid=567091246" },
  ],
};

function openInsideApp(navigate: ReturnType<typeof useNavigate>, href: string) {
  navigate(`/browse?url=${encodeURIComponent(href)}`);
}

function TopBar() {
  const location = useLocation();
  const isChart = location.pathname.startsWith("/chart");
  return (
    <div style={{position:'sticky', top:0, zIndex:10, borderBottom:'1px solid #ddd', background:'rgba(255,255,255,.9)', backdropFilter:'blur(6px)'}}>
      <div style={{display:'grid', gridTemplateColumns:'1fr auto 1fr', alignItems:'center', padding:'8px 12px'}}>
        <div />
        <div style={{display:'flex', alignItems:'center', gap:8, justifyContent:'center'}}>
          <div style={{width:24, height:24, background:'#FFD700', border:'1px solid #000', borderRadius:6}} />
          <div style={{fontWeight:900}}>ГКС 1.1</div>
        </div>
        <div style={{justifySelf:'end', fontSize:12, color:'#666'}}>{isChart ? "График: /gks-chart/index.html" : ""}</div>
      </div>
      <div style={{display:'flex', gap:6, justifyContent:'center', padding:'0 12px 8px'}}>
        <NavLink to="/" end style={({isActive})=>({padding:'6px 8px', borderRadius:6, background:isActive?'#FFD700':'transparent', color:isActive?'#000':'#333'})}>Навигация</NavLink>
        <NavLink to="/chart" style={({isActive})=>({padding:'6px 8px', borderRadius:6, background:isActive?'#FFD700':'transparent', color:isActive?'#000':'#333'})}>График</NavLink>
      </div>
    </div>
  );
}

function Sidebar() {
  const navigate = useNavigate();
  const si = useMemo(()=>LINKS.si,[]);
  const aup = useMemo(()=>LINKS.aup,[]);

  const Section = ({ title, items }: { title: string; items: LinkItem[] }) => (
    <div>
      <div style={{padding:'0 8px', fontSize:12, textTransform:'uppercase', color:'#666', marginBottom:6}}>{title}</div>
      <div style={{display:'flex', flexDirection:'column', gap:8}}>
        {items.map((it, i) => (
          <button
            key={it.label}
            onClick={()=>openInsideApp(navigate, it.href)}
            style={{textAlign:'left', padding:'10px 12px', borderRadius:12, border:'1px solid', borderColor:i%2===0?'#000':'#FFD700', background:i%2===0?'#FFD700':'#000', color:i%2===0?'#000':'#FFD700'}}
          >
            {it.label}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div style={{height:'100%', width:'100%', maxWidth:320, padding:12, borderRight:'1px solid #eee'}}>
      <div style={{display:'grid', gap:24}}>
        <Section title="СИ" items={si} />
        <Section title="АУП" items={aup} />
      </div>
    </div>
  );
}

function NavigationPage() {
  return (
    <div style={{height:'calc(100vh - 48px)', display:'grid', gridTemplateColumns:'320px 1fr'}}>
      <Sidebar />
      <div style={{padding:16, display:'flex', alignItems:'center', justifyContent:'center'}}>
        <div style={{width:'100%', maxWidth:720}}>
          <div style={{border:'4px solid #000', background:'#FFD700', color:'#000', textAlign:'center', fontWeight:800, fontSize:36, padding:'24px', borderRadius:16}}>ГКС 1.1</div>
          <div style={{marginTop:12, textAlign:'center', color:'#555'}}>Выберите ссылку слева — она откроется во встроенном браузере.</div>
        </div>
      </div>
    </div>
  );
}

function ChartEmbed() {
  const src = "/gks-chart/index.html";
  const isElectron = /Electron/i.test(navigator.userAgent);
  const [reloadKey, setReloadKey] = useState(0);

  return (
    <div style={{height:'calc(100vh - 48px)'}}>
      <div style={{display:'flex', gap:8, alignItems:'center', borderBottom:'1px solid #eee', padding:'6px 10px'}}>
        <div style={{fontSize:12, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis'}}>📊 График — {src}</div>
        <div style={{marginLeft:'auto', display:'flex', gap:6}}>
          <button onClick={()=>setReloadKey(k=>k+1)} style={{padding:'6px 8px', border:'1px solid #ccc', borderRadius:6}}>⟲ Обновить</button>
          <button onClick={()=>window.open(src, "_blank", "noreferrer")} style={{padding:'6px 8px', border:'1px solid #ccc', borderRadius:6}}>↗ Открыть отдельно</button>
        </div>
      </div>
      <div style={{width:'100%', height:'calc(100% - 40px)'}}>
        {isElectron ? (
          <webview key={reloadKey} src={src} allowpopups style={{ width: '100%', height: '100%', border: '0' }} />
        ) : (
          <iframe key={reloadKey} src={src} title="ГКС 1.1 — График" style={{width:'100%', height:'100%', border:0}} />
        )}
      </div>
    </div>
  );
}

function InAppBrowser() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const initialUrl = params.get("url") || "about:blank";
  const isElectron = /Electron/i.test(navigator.userAgent);

  const [currentUrl, setCurrentUrl] = useState(initialUrl);
  const [reloadKey, setReloadKey] = useState(0);
  const webviewRef = useRef<any>(null);

  useEffect(()=>{ setCurrentUrl(initialUrl); }, [initialUrl]);

  const goBack = () => {
    if (isElectron && webviewRef.current?.goBack) webviewRef.current.goBack();
    else window.history.back();
  };
  const goForward = () => {
    if (isElectron && webviewRef.current?.goForward) webviewRef.current.goForward();
    else window.history.forward();
  };
  const reload = () => {
    if (isElectron && webviewRef.current?.reload) webviewRef.current.reload();
    else setReloadKey(k=>k+1);
  };

  return (
    <div style={{height:'calc(100vh - 48px)'}}>
      <div style={{display:'flex', gap:8, alignItems:'center', borderBottom:'1px solid #eee', padding:'6px 10px'}}>
        <div style={{display:'flex', gap:6}}>
          <button onClick={goBack} style={{padding:'6px 8px', border:'1px solid #ccc', borderRadius:6}}>← Назад</button>
          <button onClick={goForward} style={{padding:'6px 8px', border:'1px solid #ccc', borderRadius:6}}>Вперёд →</button>
          <button onClick={reload} style={{padding:'6px 8px', border:'1px solid #ccc', borderRadius:6}}>⟲ Обновить</button>
        </div>
        <div style={{marginLeft:'auto', fontSize:12, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis'}}>🔗 {currentUrl}</div>
      </div>
      <div style={{width:'100%', height:'calc(100% - 40px)'}}>
        {isElectron ? (
          <webview key={currentUrl + '#' + reloadKey} src={currentUrl} allowpopups ref={webviewRef} style={{ width: '100%', height: '100%', border: '0' }} />
        ) : (
          <iframe key={currentUrl + '#' + reloadKey} src={currentUrl} title="Встроенный браузер" style={{width:'100%', height:'100%', border:0}} />
        )}
      </div>
    </div>
  );
}

function Layout() {
  return (
    <div style={{minHeight:'100vh'}}>
      <TopBar />
      <Routes>
        <Route path="/" element={<NavigationPage />} />
        <Route path="/chart" element={<ChartEmbed />} />
        <Route path="/browse" element={<InAppBrowser />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default function AppShell() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
