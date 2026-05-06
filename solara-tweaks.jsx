const SOLARA_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accentHue": 90,
  "accentName": "Amarelo Sol",
  "darkness": 100,
  "heroStyle": "Editorial",
  "showBadge": true,
  "tickerSpeed": 50,
  "headlineVariant": "A energia que vem do sol"
}/*EDITMODE-END*/;

const ACCENTS = {
  "Amarelo Sol": { sun: "#F2C94C", sun2: "#E8A93A" },
  "Laranja":     { sun: "#F09040", sun2: "#D87223" },
  "Verde Lima":  { sun: "#C4D63B", sun2: "#9CB126" },
  "Coral":       { sun: "#F2785C", sun2: "#D85540" },
  "Cobre":       { sun: "#D9A05B", sun2: "#B07832" }
};

const HEADLINES = {
  "A energia que vem do sol": [
    'A energia que',
    'vem do <em>sol</em>,',
    '<span class="ring">feita</span> para o',
    'seu telhado.'
  ],
  "Energia limpa, conta enxuta": [
    'Energia <em>limpa</em>,',
    'conta de luz',
    '<span class="ring">enxuta</span>.',
    'Para sempre.'
  ],
  "O sol é seu sócio agora": [
    'O <em>sol</em> é seu',
    '<span class="ring">sócio</span>',
    'a partir de',
    'agora.'
  ]
};

function wrapLines(lines) {
  return lines.map(l => `<span class="line"><span>${l}</span></span>`).join('');
}

function App() {
  const { TweaksPanel, useTweaks, TweakSection, TweakSlider, TweakToggle, TweakRadio, TweakSelect } = window;
  if (!TweaksPanel) return null;
  const [tweaks, setTweak] = useTweaks(SOLARA_DEFAULTS);

  React.useEffect(() => {
    const r = document.documentElement;
    const a = ACCENTS[tweaks.accentName] || ACCENTS["Amarelo Sol"];
    r.style.setProperty('--sun', a.sun);
    r.style.setProperty('--sun-2', a.sun2);

    if (tweaks.darkness < 50) {
      r.style.setProperty('--bg', '#F5EFE3');
      r.style.setProperty('--bg-2', '#EDE5D2');
      r.style.setProperty('--cream', '#0E0F0C');
      r.style.setProperty('--cream-2', '#2A3A2C');
      r.style.setProperty('--line', 'rgba(14,15,12,0.14)');
      r.style.setProperty('--line-2', 'rgba(14,15,12,0.07)');
      r.style.setProperty('--muted', 'rgba(14,15,12,0.55)');
    } else {
      r.style.setProperty('--bg', '#0E0F0C');
      r.style.setProperty('--bg-2', '#14160F');
      r.style.setProperty('--cream', '#F5EFE3');
      r.style.setProperty('--cream-2', '#E8E0CD');
      r.style.setProperty('--line', 'rgba(245,239,227,0.14)');
      r.style.setProperty('--line-2', 'rgba(245,239,227,0.07)');
      r.style.setProperty('--muted', 'rgba(245,239,227,0.55)');
    }

    document.querySelectorAll('.ticker-track').forEach(el => {
      el.style.animationDuration = tweaks.tickerSpeed + 's';
    });

    const badge = document.querySelector('.hero-badge');
    if (badge) badge.style.display = tweaks.showBadge ? 'flex' : 'none';

    const h1 = document.querySelector('.hero-h1');
    if (h1 && HEADLINES[tweaks.headlineVariant]) {
      h1.innerHTML = wrapLines(HEADLINES[tweaks.headlineVariant]);
      h1.querySelectorAll('.line > span').forEach(s => {
        s.style.animation = 'none';
        void s.offsetWidth;
        s.style.animation = '';
      });
    }

    const hero = document.querySelector('.hero');
    if (hero) {
      if (tweaks.heroStyle === 'Minimal') {
        hero.querySelector('.hero-grid').style.opacity = '0';
        hero.querySelector('.grain').style.opacity = '0.2';
      } else if (tweaks.heroStyle === 'Maximal') {
        hero.querySelector('.hero-grid').style.opacity = '1';
        hero.querySelector('.grain').style.opacity = '0.8';
      } else {
        hero.querySelector('.hero-grid').style.opacity = '';
        hero.querySelector('.grain').style.opacity = '';
      }
    }
  }, [tweaks]);

  return (
    <TweaksPanel title="Tweaks" subtitle="SOLARA · Landing">
      <TweakSection title="Cor de acento">
        <TweakSelect
          label="Paleta"
          value={tweaks.accentName}
          options={Object.keys(ACCENTS)}
          onChange={(v) => setTweak('accentName', v)}
        />
      </TweakSection>
      <TweakSection title="Hero">
        <TweakSelect
          label="Headline"
          value={tweaks.headlineVariant}
          options={Object.keys(HEADLINES)}
          onChange={(v) => setTweak('headlineVariant', v)}
        />
        <TweakRadio
          label="Estilo"
          value={tweaks.heroStyle}
          options={['Minimal', 'Editorial', 'Maximal']}
          onChange={(v) => setTweak('heroStyle', v)}
        />
        <TweakToggle
          label="Badge solar girando"
          value={tweaks.showBadge}
          onChange={(v) => setTweak('showBadge', v)}
        />
      </TweakSection>
      <TweakSection title="Tema & Movimento">
        <TweakSlider
          label="Modo escuro"
          value={tweaks.darkness}
          min={0} max={100} step={100}
          onChange={(v) => setTweak('darkness', v)}
        />
        <TweakSlider
          label="Velocidade ticker (s)"
          value={tweaks.tickerSpeed}
          min={20} max={120} step={5}
          onChange={(v) => setTweak('tickerSpeed', v)}
        />
      </TweakSection>
    </TweaksPanel>
  );
}

const root = ReactDOM.createRoot(document.getElementById('tweaks-root'));
root.render(<App />);
