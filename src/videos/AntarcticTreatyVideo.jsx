import React from 'react';
import {Audio} from '@remotion/media';
import {
  AbsoluteFill,
  Easing,
  Series,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const palette = {
  bg: '#061723',
  bg2: '#0d2c40',
  panel: 'rgba(8, 28, 43, 0.78)',
  panelSoft: 'rgba(158, 220, 255, 0.12)',
  ice: '#dff7ff',
  sky: '#8fddff',
  teal: '#3fd0c9',
  mint: '#bdf2e0',
  line: 'rgba(185, 232, 255, 0.24)',
  gold: '#ffd166',
  coral: '#ff8c69',
};

const sceneDurations = {
  hero: 180,
  timeline: 330,
  principles: 270,
  governance: 270,
  environment: 300,
  outro: 210,
};

const narrationFiles = {
  hero: 'narration/scene-01-hero.wav',
  timeline: 'narration/scene-02-timeline.wav',
  principles: 'narration/scene-03-principles.wav',
  governance: 'narration/scene-04-governance.wav',
  environment: 'narration/scene-05-environment.wav',
  outro: 'narration/scene-06-outro.wav',
};

const timelineItems = [
  {
    year: '1959',
    label: '採択',
    body: '12月1日、ワシントンで南極条約が署名されました。',
  },
  {
    year: '1961',
    label: '発効',
    body: '6月23日に発効し、南極利用の基本ルールになりました。',
  },
  {
    year: '60°S',
    label: '対象地域',
    body: '南緯60度以南を対象にし、軍事化ではなく平和利用を掲げます。',
  },
];

const principleItems = [
  ['平和利用', '南極は軍事拠点にせず、平和目的に限って使います。'],
  ['科学の自由', '観測や研究を自由に行い、国際協力を促進します。'],
  ['情報共有', '研究計画や成果を交換し、透明性を高めます。'],
  ['領有権の凍結', '既存の主張を棚上げし、新たな主張の拡大を避けます。'],
];

const governanceItems = [
  '核実験と放射性廃棄物の処分を認めない',
  '査察制度により各国の活動を相互に確認できる',
  '現地の行動ルールを共通化し、衝突リスクを下げる',
];

const environmentItems = [
  '1991年の環境保護議定書で、南極を「平和と科学のための自然保護区」と位置づけました。',
  '鉱物資源活動は、科学研究を除いて原則として禁止されています。',
  '観光や研究でも、環境影響評価と保全措置が重視されます。',
];

const relevanceItems = [
  '気候変動の観測拠点',
  '国際協調の成功例',
  '環境ガバナンスの土台',
];

const fullFrame = '0 18px 60px rgba(0, 0, 0, 0.28)';

const baseFontFamily =
  '"Aptos","Yu Gothic UI","Hiragino Sans","Noto Sans JP",sans-serif';

const slideUp = (frame, fps, delay = 0) => {
  const progress = spring({
    frame: frame - delay,
    fps,
    config: {damping: 200},
    durationInFrames: 28,
  });

  return {
    opacity: progress,
    transform: `translateY(${interpolate(progress, [0, 1], [42, 0])}px)`,
  };
};

const fadeIn = (frame, start, end) =>
  interpolate(frame, [start, end], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

const drift = (frame, factor) => Math.sin(frame / 40 + factor) * 18;

const AnimatedBackground = ({frame}) => {
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 20% 20%, rgba(106, 203, 255, 0.28), transparent 30%),
        radial-gradient(circle at 82% 18%, rgba(63, 208, 201, 0.24), transparent 26%),
        linear-gradient(135deg, ${palette.bg} 0%, ${palette.bg2} 48%, #0f3e50 100%)`,
        overflow: 'hidden',
      }}
    >
      {[0, 1, 2].map((index) => {
        const size = 520 + index * 180;
        const left = index === 0 ? -80 : index === 1 ? 1180 : 320;
        const top = index === 0 ? 640 : index === 1 ? -120 : 120;

        return (
          <div
            key={index}
            style={{
              position: 'absolute',
              width: size,
              height: size,
              left,
              top,
              borderRadius: '50%',
              background:
                index === 1
                  ? 'rgba(255, 209, 102, 0.08)'
                  : 'rgba(143, 221, 255, 0.08)',
              filter: 'blur(20px)',
              transform: `translateY(${drift(frame, index + 1)}px)`,
            }}
          />
        );
      })}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '120px 120px',
          maskImage: 'linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)',
          opacity: 0.32,
        }}
      />
    </AbsoluteFill>
  );
};

const Header = ({eyebrow, title, subtitle, frame}) => {
  const {fps} = useVideoConfig();

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        ...slideUp(frame, fps, 0),
      }}
    >
      <div
        style={{
          alignSelf: 'flex-start',
          padding: '10px 18px',
          borderRadius: 999,
          border: `1px solid ${palette.line}`,
          color: palette.sky,
          fontSize: 24,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          backgroundColor: 'rgba(4, 20, 31, 0.45)',
        }}
      >
        {eyebrow}
      </div>
      <div
        style={{
          color: 'white',
          fontWeight: 700,
          fontSize: 86,
          lineHeight: 1.04,
          maxWidth: 1200,
        }}
      >
        {title}
      </div>
      {subtitle ? (
        <div
          style={{
            color: 'rgba(231, 248, 255, 0.88)',
            fontSize: 34,
            lineHeight: 1.5,
            maxWidth: 1120,
          }}
        >
          {subtitle}
        </div>
      ) : null}
    </div>
  );
};

const Pill = ({children, frame, delay}) => {
  const {fps} = useVideoConfig();

  return (
    <div
      style={{
        padding: '16px 24px',
        borderRadius: 999,
        border: `1px solid ${palette.line}`,
        background: 'rgba(5, 18, 30, 0.58)',
        color: palette.ice,
        fontSize: 27,
        ...slideUp(frame, fps, delay),
      }}
    >
      {children}
    </div>
  );
};

const Card = ({title, body, accent, frame, delay, index, compact = false}) => {
  const {fps} = useVideoConfig();
  const reveal = slideUp(frame, fps, delay);

  return (
    <div
      style={{
        flex: compact ? '1 1 0' : undefined,
        minWidth: compact ? 0 : 360,
        padding: compact ? '28px 30px' : '34px 34px 36px',
        borderRadius: 30,
        background: palette.panel,
        border: `1px solid ${palette.line}`,
        boxShadow: fullFrame,
        backdropFilter: 'blur(18px)',
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
        ...reveal,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        <div
          style={{
            fontSize: compact ? 34 : 36,
            color: 'white',
            fontWeight: 700,
            lineHeight: 1.2,
          }}
        >
          {title}
        </div>
        <div
          style={{
            width: 42,
            height: 42,
            borderRadius: '50%',
            background: accent,
            color: palette.bg,
            fontSize: 18,
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {String(index).padStart(2, '0')}
        </div>
      </div>
      <div
        style={{
          fontSize: compact ? 26 : 28,
          lineHeight: 1.55,
          color: 'rgba(226, 246, 255, 0.88)',
          whiteSpace: 'pre-line',
        }}
      >
        {body}
      </div>
    </div>
  );
};

const SceneFrame = ({children}) => (
  <AbsoluteFill
    style={{
      fontFamily: baseFontFamily,
      padding: '84px 92px',
    }}
  >
    {children}
  </AbsoluteFill>
);

const PolarRing = ({frame}) => {
  const ringScale = spring({
    frame,
    fps: 30,
    config: {damping: 200},
    durationInFrames: 40,
  });

  return (
    <div
      style={{
        position: 'relative',
        width: 520,
        height: 520,
        transform: `scale(${interpolate(ringScale, [0, 1], [0.9, 1])})`,
        opacity: ringScale,
      }}
    >
      {[1, 0.72, 0.44].map((ratio, index) => (
        <div
          key={ratio}
          style={{
            position: 'absolute',
            inset: `${(1 - ratio) * 50}%`,
            borderRadius: '50%',
            border: `2px solid ${
              index === 0 ? 'rgba(255,255,255,0.9)' : 'rgba(191, 232, 255, 0.22)'
            }`,
            boxShadow:
              index === 0 ? '0 0 0 18px rgba(255,255,255,0.03) inset' : 'none',
          }}
        />
      ))}
      <div
        style={{
          position: 'absolute',
          inset: '18%',
          borderRadius: '50%',
          background:
            'radial-gradient(circle at 50% 45%, rgba(223,247,255,0.95), rgba(160,224,255,0.34) 60%, rgba(6,23,35,0.16) 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          color: palette.bg,
          fontSize: 42,
          fontWeight: 800,
          lineHeight: 1.25,
        }}
      >
        南極
        <br />
        Treaty Area
      </div>
      <div
        style={{
          position: 'absolute',
          right: -22,
          top: 238,
          padding: '10px 16px',
          borderRadius: 999,
          background: palette.gold,
          color: palette.bg,
          fontSize: 24,
          fontWeight: 800,
        }}
      >
        60°S
      </div>
    </div>
  );
};

const HeroScene = ({title, subtitle}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const shine = interpolate(frame, [0, 120], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <SceneFrame>
      <Audio src={staticFile(narrationFiles.hero)} volume={0.95} />
      <AnimatedBackground frame={frame} />
      <div
        style={{
          position: 'absolute',
          right: 110,
          top: 120,
          width: 420,
          height: 420,
          borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.16)',
          boxShadow: '0 0 0 36px rgba(255,255,255,0.03)',
          opacity: 0.5 + shine * 0.3,
        }}
      />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          height: '100%',
          position: 'relative',
        }}
      >
        <Header
          eyebrow="History and Governance"
          title={title}
          subtitle={subtitle}
          frame={frame}
        />
        <div
          style={{
            display: 'flex',
            gap: 18,
            flexWrap: 'wrap',
            maxWidth: 1180,
          }}
        >
          <Pill frame={frame} delay={6}>
            1959年に署名
          </Pill>
          <Pill frame={frame} delay={12}>
            1961年に発効
          </Pill>
          <Pill frame={frame} delay={18}>
            キーワードは「平和」「科学」「協力」
          </Pill>
        </div>
        <div
          style={{
            position: 'absolute',
            right: 0,
            bottom: 0,
            width: 700,
            height: 260,
            borderRadius: 36,
            background:
              'linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))',
            border: `1px solid ${palette.line}`,
            boxShadow: fullFrame,
            padding: '28px 32px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            ...slideUp(frame, fps, 16),
          }}
        >
          <div style={{fontSize: 28, color: palette.sky, letterSpacing: '0.08em'}}>
            なぜ重要か
          </div>
          <div style={{fontSize: 42, color: 'white', lineHeight: 1.35, fontWeight: 700}}>
            南極を「競争の場」ではなく、
            <br />
            「協力の場」として保つための土台です。
          </div>
        </div>
      </div>
    </SceneFrame>
  );
};

const TimelineScene = () => {
  const frame = useCurrentFrame();

  return (
    <SceneFrame>
      <Audio src={staticFile(narrationFiles.timeline)} volume={0.95} />
      <AnimatedBackground frame={frame + 40} />
      <Header
        eyebrow="Timeline"
        title="いつ、どんな条約として始まったのか"
        subtitle="南極条約は冷戦期に生まれましたが、対立よりも共同研究を選んだ点が特徴です。"
        frame={frame}
      />
      <div
        style={{
          display: 'flex',
          gap: 24,
          marginTop: 70,
        }}
      >
        {timelineItems.map((item, index) => (
          <div key={item.year} style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 18}}>
            <div
              style={{
                height: 6,
                borderRadius: 999,
                background:
                  index === 2
                    ? `linear-gradient(90deg, ${palette.teal}, ${palette.gold})`
                    : `linear-gradient(90deg, ${palette.sky}, ${palette.teal})`,
                opacity: fadeIn(frame, 8 + index * 8, 26 + index * 8),
              }}
            />
            <Card
              title={item.year}
              body={`${item.label}\n${item.body}`}
              accent={index === 1 ? palette.gold : palette.teal}
              frame={frame}
              delay={8 + index * 8}
              index={index + 1}
            />
          </div>
        ))}
      </div>
    </SceneFrame>
  );
};

const PrinciplesScene = () => {
  const frame = useCurrentFrame();

  return (
    <SceneFrame>
      <Audio src={staticFile(narrationFiles.principles)} volume={0.95} />
      <AnimatedBackground frame={frame + 80} />
      <Header
        eyebrow="Core Rules"
        title="条約の柱は 4 つ"
        subtitle="単に『南極へ行くな』ではなく、どう使うべきかを国際的に整理したルールです。"
        frame={frame}
      />
      <div
        style={{
          marginTop: 54,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 22,
        }}
      >
        {principleItems.map(([title, body], index) => (
          <Card
            key={title}
            title={title}
            body={body}
            accent={index % 2 === 0 ? palette.teal : palette.gold}
            frame={frame}
            delay={8 + index * 7}
            index={index + 1}
            compact
          />
        ))}
      </div>
    </SceneFrame>
  );
};

const GovernanceScene = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <SceneFrame>
      <Audio src={staticFile(narrationFiles.governance)} volume={0.95} />
      <AnimatedBackground frame={frame + 120} />
      <Header
        eyebrow="How It Works"
        title="南極をどう管理しているのか"
        subtitle="対象地域は南緯60度以南。査察や情報共有によって、現地での透明性を保ちます。"
        frame={frame}
      />
      <div
        style={{
          marginTop: 44,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 44,
        }}
      >
        <div
          style={{
            width: 620,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            ...slideUp(frame, fps, 12),
          }}
        >
          <PolarRing frame={frame} />
        </div>
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
          }}
        >
          {governanceItems.map((item, index) => (
            <div
              key={item}
              style={{
                padding: '24px 28px',
                borderRadius: 24,
                background: palette.panel,
                border: `1px solid ${palette.line}`,
                color: 'white',
                fontSize: 28,
                lineHeight: 1.5,
                boxShadow: fullFrame,
                ...slideUp(frame, fps, 14 + index * 8),
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </SceneFrame>
  );
};

const EnvironmentScene = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <SceneFrame>
      <Audio src={staticFile(narrationFiles.environment)} volume={0.95} />
      <AnimatedBackground frame={frame + 160} />
      <Header
        eyebrow="Environment"
        title="その後は環境保護も大きなテーマに"
        subtitle="南極条約体制は、後の議定書によって環境保全の枠組みも強化していきました。"
        frame={frame}
      />
      <div
        style={{
          marginTop: 50,
          display: 'grid',
          gridTemplateColumns: '360px 1fr',
          gap: 28,
          alignItems: 'stretch',
        }}
      >
        <div
          style={{
            borderRadius: 36,
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))',
            border: `1px solid ${palette.line}`,
            boxShadow: fullFrame,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: 36,
            ...slideUp(frame, fps, 10),
          }}
        >
          <div style={{fontSize: 28, color: palette.sky, letterSpacing: '0.12em'}}>Protocol</div>
          <div style={{fontSize: 112, color: 'white', fontWeight: 800, lineHeight: 1}}>1991</div>
          <div style={{marginTop: 18, fontSize: 28, color: palette.ice, lineHeight: 1.5}}>
            環境保護議定書
            <br />
            (Madrid Protocol)
          </div>
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
          {environmentItems.map((item, index) => (
            <div
              key={item}
              style={{
                padding: '26px 30px',
                borderRadius: 28,
                background: palette.panel,
                border: `1px solid ${palette.line}`,
                color: 'rgba(236, 249, 255, 0.92)',
                fontSize: 30,
                lineHeight: 1.5,
                boxShadow: fullFrame,
                ...slideUp(frame, fps, 14 + index * 7),
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </SceneFrame>
  );
};

const OutroScene = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <SceneFrame>
      <Audio src={staticFile(narrationFiles.outro)} volume={0.95} />
      <AnimatedBackground frame={frame + 220} />
      <div
        style={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <Header
          eyebrow="Takeaway"
          title="南極条約は、極地を守るための国際協調の実験場"
          subtitle="領土・軍事・資源をめぐる衝突を抑えながら、科学観測と環境保全を両立させています。"
          frame={frame}
        />
        <div
          style={{
            display: 'flex',
            gap: 18,
            flexWrap: 'wrap',
          }}
        >
          {relevanceItems.map((item, index) => (
            <Pill key={item} frame={frame} delay={10 + index * 8}>
              {item}
            </Pill>
          ))}
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 28,
          }}
        >
          <div
            style={{
              fontSize: 48,
              lineHeight: 1.35,
              color: 'white',
              maxWidth: 1100,
              fontWeight: 700,
              ...slideUp(frame, fps, 18),
            }}
          >
            だから南極条約は、いまでも
            <br />
            「地球規模の課題をどう共同で扱うか」を考えるヒントになります。
          </div>
          <div
            style={{
              fontSize: 28,
              color: palette.sky,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              ...slideUp(frame, fps, 24),
            }}
          >
            Antarctic Treaty Explainer
          </div>
        </div>
      </div>
    </SceneFrame>
  );
};

export const AntarcticTreatyVideo = ({title, subtitle}) => {
  return (
    <AbsoluteFill style={{backgroundColor: palette.bg}}>
      <Series>
        <Series.Sequence durationInFrames={sceneDurations.hero}>
          <HeroScene title={title} subtitle={subtitle} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={sceneDurations.timeline}>
          <TimelineScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={sceneDurations.principles}>
          <PrinciplesScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={sceneDurations.governance}>
          <GovernanceScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={sceneDurations.environment}>
          <EnvironmentScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={sceneDurations.outro}>
          <OutroScene />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
