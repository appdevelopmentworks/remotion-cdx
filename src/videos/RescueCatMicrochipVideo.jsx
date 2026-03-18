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

const u = (value) => JSON.parse(`"${value}"`);

const copy = {
  title: u('\\u4fdd\\u8b77\\u732b\\u3068\\u0049\\u0043\\u30c1\\u30c3\\u30d7'),
  subtitle: u(
    '\\u8ff7\\u5b50\\u5bfe\\u7b56\\u3068\\u5bb6\\u65cf\\u306b\\u3064\\u306a\\u3050\\u3001\\u5c0f\\u3055\\u304f\\u3066\\u983c\\u308c\\u308b\\u76ee\\u5370\\u3002',
  ),
  tags: [
    u('\\u8ff7\\u5b50\\u5bfe\\u7b56'),
    u('\\u8b72\\u6e21\\u5f8c\\u3082\\u5b89\\u5fc3'),
    u('\\u767b\\u9332\\u304c\\u5927\\u5207'),
  ],
  whatTitle: u('\\u0049\\u0043\\u30c1\\u30c3\\u30d7\\u306f\\u306a\\u306b\\u3092\\u3059\\u308b\\u306e\\uff1f'),
  whatBody: u(
    '\\u732b\\u306e\\u4f53\\u306b\\u5165\\u308b\\u5c0f\\u3055\\u306a\\u8b58\\u5225\\u7968\\u3002\\u8aad\\u307f\\u53d6\\u308a\\u6a5f\\u3067\\u756a\\u53f7\\u3092\\u78ba\\u8a8d\\u3057\\u3066\\u3001\\u767b\\u9332\\u60c5\\u5831\\u306b\\u3064\\u306a\\u3052\\u307e\\u3059\\u3002',
  ),
  whatCan: u(
    '\\u8b58\\u5225\\u756a\\u53f7\\u3092\\u8aad\\u307f\\u53d6\\u3063\\u3066\\u3001\\u767b\\u9332\\u60c5\\u5831\\u306e\\u78ba\\u8a8d\\u306b\\u3064\\u306a\\u3052\\u308b',
  ),
  whatCannot: u(
    '\\u0047\\u0050\\u0053\\u306e\\u3088\\u3046\\u306b\\u3001\\u4eca\\u3044\\u308b\\u5834\\u6240\\u3092\\u9001\\u4fe1\\u3059\\u308b\\u308f\\u3051\\u3067\\u306f\\u306a\\u3044',
  ),
  rescueTitle: u('\\u4fdd\\u8b77\\u732b\\u306b\\u3069\\u3046\\u5f79\\u7acb\\u3064\\uff1f'),
  rescueBody: u(
    '\\u4fdd\\u8b77\\u3055\\u308c\\u305f\\u732b\\u306f\\u3001\\u8ff7\\u5b50\\u304b\\u3069\\u3046\\u304b\\u5206\\u304b\\u3089\\u306a\\u3044\\u3053\\u3068\\u304c\\u3042\\u308a\\u307e\\u3059\\u3002\\u0049\\u0043\\u30c1\\u30c3\\u30d7\\u306f\\u3001\\u5bb6\\u65cf\\u3084\\u5c65\\u6b74\\u306b\\u3064\\u306a\\u304c\\u308b\\u624b\\u304c\\u304b\\u308a\\u306b\\u306a\\u308a\\u307e\\u3059\\u3002',
  ),
  flow: [
    u('\\u4fdd\\u8b77'),
    u('\\u30b9\\u30ad\\u30e3\\u30f3'),
    u('\\u5bb6\\u65cf\\u3084\\u60c5\\u5831\\u3078'),
  ],
  benefitsTitle: u('\\u4fdd\\u8b77\\u732b\\u306b\\u3046\\u308c\\u3057\\u3044\\u30e1\\u30ea\\u30c3\\u30c8'),
  benefits: [
    {
      title: u('\\u518d\\u4f1a\\u306e\\u304d\\u3063\\u304b\\u3051'),
      body: u('\\u5143\\u306e\\u5bb6\\u65cf\\u306b\\u623b\\u308c\\u308b\\u53ef\\u80fd\\u6027\\u304c\\u9ad8\\u307e\\u308b'),
    },
    {
      title: u('\\u707d\\u5bb3\\u6642\\u306e\\u8eab\\u5143\\u78ba\\u8a8d'),
      body: u('\\u907f\\u96e3\\u3084\\u79fb\\u52d5\\u306e\\u3068\\u304d\\u3082\\u7167\\u4f1a\\u3057\\u3084\\u3059\\u3044'),
    },
    {
      title: u('\\u8b72\\u6e21\\u5f8c\\u3082\\u5b89\\u5fc3'),
      body: u('\\u9996\\u8f2a\\u304c\\u5916\\u308c\\u3066\\u3082\\u60c5\\u5831\\u304c\\u6b8b\\u308b'),
    },
  ],
  procedureTitle: u('\\u8fce\\u3048\\u305f\\u3042\\u3068\\u306b\\u78ba\\u8a8d\\u3057\\u305f\\u3044\\u3053\\u3068'),
  steps: [
    u('\\u30c1\\u30c3\\u30d7\\u306e\\u6709\\u7121\\u3092\\u78ba\\u8a8d'),
    u('\\u756a\\u53f7\\u3068\\u767b\\u9332\\u60c5\\u5831\\u3092\\u30c1\\u30a7\\u30c3\\u30af'),
    u('\\u5fc5\\u8981\\u306a\\u3089\\u5909\\u66f4\\u767b\\u9332'),
  ],
  envNote: u(
    '\\u74b0\\u5883\\u7701\\u3067\\u306f\\u3001\\u8ca9\\u58f2\\u3055\\u308c\\u308b\\u72ac\\u3084\\u732b\\u3078\\u306e\\u88c5\\u7740\\u304c\\u7fa9\\u52d9\\u5316\\u3055\\u308c\\u3066\\u3044\\u307e\\u3059\\u3002\\u52d5\\u7269\\u611b\\u8b77\\u56e3\\u4f53\\u306a\\u3069\\u304b\\u3089\\u8fce\\u3048\\u305f\\u732b\\u3067\\u3082\\u3001\\u88c5\\u7740\\u3068\\u767b\\u9332\\u304c\\u63a8\\u5968\\u3055\\u308c\\u3066\\u3044\\u307e\\u3059\\u3002',
  ),
  outroTitle: u('\\u5c0f\\u3055\\u306a\\u30c1\\u30c3\\u30d7\\u304c\\u3001\\u732b\\u3092\\u5b88\\u308b'),
  outroBody: u(
    '\\u4fdd\\u8b77\\u732b\\u306b\\u0049\\u0043\\u30c1\\u30c3\\u30d7\\u304c\\u3042\\u308b\\u3068\\u3001\\u3082\\u3057\\u3082\\u306e\\u6642\\u306b\\u5bb6\\u65cf\\u3078\\u3064\\u306a\\u304c\\u308b\\u78ba\\u7387\\u304c\\u4e0a\\u304c\\u308a\\u307e\\u3059\\u3002\\u304b\\u308f\\u3044\\u3044\\u547d\\u3092\\u5b88\\u308b\\u3001\\u5c0f\\u3055\\u3044\\u304a\\u5b88\\u308a\\u3067\\u3059\\u3002',
  ),
};

const narration = {
  hero: 'narration-rescue-cat/scene-01-hero.wav',
  what: 'narration-rescue-cat/scene-02-what.wav',
  rescue: 'narration-rescue-cat/scene-03-rescue.wav',
  benefits: 'narration-rescue-cat/scene-04-benefits.wav',
  procedure: 'narration-rescue-cat/scene-05-procedure.wav',
  outro: 'narration-rescue-cat/scene-06-outro.wav',
};

const durations = {hero: 210, what: 330, rescue: 300, benefits: 240, procedure: 360, outro: 240};

const palette = {
  bg: '#fff8f4',
  peach: '#ffd9c7',
  mint: '#d8f5e9',
  blue: '#dcecff',
  coral: '#ff8f7a',
  chip: '#7b83ff',
  cream: '#fffdf8',
  text: '#6d5450',
  soft: '#876f6a',
  line: 'rgba(122, 99, 92, 0.15)',
  shadow: '0 18px 48px rgba(210, 148, 123, 0.18)',
};

const slide = (frame, fps, delay = 0) => {
  const p = spring({frame: frame - delay, fps, config: {damping: 200}, durationInFrames: 26});
  return {opacity: p, transform: `translateY(${interpolate(p, [0, 1], [32, 0])}px)`};
};

const Shell = ({children}) => (
  <AbsoluteFill
    style={{
      fontFamily: '"Aptos","Yu Gothic UI","Hiragino Sans","Noto Sans JP",sans-serif',
      color: palette.text,
      padding: '72px 84px',
      overflow: 'hidden',
      background:
        'radial-gradient(circle at 15% 20%, rgba(255,255,255,0.92), transparent 24%), linear-gradient(135deg, #fff8f4 0%, #fff1e8 55%, #fffaf5 100%)',
    }}
  >
    {children}
  </AbsoluteFill>
);

const Header = ({eyebrow, title, body, frame}) => {
  const {fps} = useVideoConfig();
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 16, ...slide(frame, fps)}}>
      <div style={{alignSelf: 'flex-start', padding: '10px 18px', borderRadius: 999, background: 'rgba(255,255,255,0.82)', border: `1px solid ${palette.line}`, fontSize: 22, color: palette.soft, letterSpacing: '0.12em', textTransform: 'uppercase'}}>{eyebrow}</div>
      <div style={{fontSize: 84, fontWeight: 800, lineHeight: 1.05, maxWidth: 980}}>{title}</div>
      {body ? <div style={{fontSize: 32, lineHeight: 1.5, color: palette.soft, maxWidth: 980}}>{body}</div> : null}
    </div>
  );
};

const Card = ({title, body, frame, delay, color}) => {
  const {fps} = useVideoConfig();
  return (
    <div style={{flex: 1, minWidth: 0, borderRadius: 32, background: 'rgba(255,255,255,0.84)', border: `1px solid ${palette.line}`, boxShadow: palette.shadow, padding: '26px 28px', display: 'flex', flexDirection: 'column', gap: 16, ...slide(frame, fps, delay)}}>
      <div style={{fontSize: 34, fontWeight: 800, color}}>{title}</div>
      <div style={{fontSize: 27, lineHeight: 1.55, color: palette.soft}}>{body}</div>
    </div>
  );
};

const Cat = ({frame, sleep = false}) => {
  const eyeScale = sleep ? 0.18 : interpolate(Math.sin(frame / 14), [-1, -0.82, -0.7, 1], [1, 0.15, 1, 1]);
  const bob = Math.sin(frame / 28) * 8;
  return (
    <div style={{position: 'relative', width: 320, height: 320, transform: `translateY(${bob}px)`}}>
      <div style={{position: 'absolute', bottom: 16, left: 88, width: 200, height: 150, borderRadius: '46% 46% 40% 40%', background: palette.cream, border: `4px solid ${palette.line}`}} />
      <div style={{position: 'absolute', bottom: 60, left: 60, width: 220, height: 186, borderRadius: '48%', background: palette.cream, border: `4px solid ${palette.line}`, boxShadow: palette.shadow}} />
      <div style={{position: 'absolute', top: 28, left: 78, width: 64, height: 90, borderRadius: '20px 20px 8px 8px', background: palette.cream, border: `4px solid ${palette.line}`, transform: 'rotate(-24deg)'}} />
      <div style={{position: 'absolute', top: 28, left: 210, width: 64, height: 90, borderRadius: '20px 20px 8px 8px', background: palette.cream, border: `4px solid ${palette.line}`, transform: 'rotate(24deg)'}} />
      <div style={{position: 'absolute', top: 132, left: 116, width: 22, height: 30, borderRadius: '50%', background: palette.text, transform: `scaleY(${eyeScale})`}} />
      <div style={{position: 'absolute', top: 132, left: 196, width: 22, height: 30, borderRadius: '50%', background: palette.text, transform: `scaleY(${eyeScale})`}} />
      <div style={{position: 'absolute', top: 170, left: 150, width: 34, height: 26, background: '#ff9f95', clipPath: 'polygon(50% 100%, 0 0, 100% 0)'}} />
      <div style={{position: 'absolute', top: 196, left: 140, width: 54, height: 24, borderBottom: `4px solid ${palette.text}`, borderRadius: '0 0 40px 40px'}} />
      {sleep ? <div style={{position: 'absolute', top: 110, left: 220, fontSize: 34, color: palette.soft}}>z</div> : null}
    </div>
  );
};

const Chip = () => (
  <div style={{position: 'relative', width: 190, height: 124, borderRadius: 28, background: `linear-gradient(135deg, ${palette.chip}, #a8b2ff)`, boxShadow: palette.shadow}}>
    <div style={{position: 'absolute', inset: 18, borderRadius: 20, border: '2px solid rgba(255,255,255,0.6)'}} />
    {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 38, top: 34 + i * 22, width: 114, height: 8, borderRadius: 999, background: 'rgba(255,255,255,0.84)'}} />)}
  </div>
);

const HeroScene = ({title, subtitle}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <Shell>
      <Audio src={staticFile(narration.hero)} volume={0.95} />
      <div style={{display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'space-between', gap: 40}}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 28, maxWidth: 980}}>
          <Header eyebrow="Rescue Cat Guide" title={title} body={subtitle} frame={frame} />
          <div style={{display: 'flex', gap: 16, flexWrap: 'wrap'}}>
            {copy.tags.map((tag, index) => (
              <div key={tag} style={{padding: '14px 22px', borderRadius: 999, background: [palette.peach, palette.mint, palette.blue][index], border: `1px solid ${palette.line}`, boxShadow: palette.shadow, fontSize: 26, ...slide(frame, fps, 8 + index * 6)}}>
                {tag}
              </div>
            ))}
          </div>
        </div>
        <div style={{position: 'relative', width: 580, height: 580, borderRadius: '50%', background: 'rgba(255,255,255,0.76)', border: `1px solid ${palette.line}`, boxShadow: palette.shadow}}>
          <div style={{position: 'absolute', left: 118, top: 130}}><Cat frame={frame} /></div>
          <div style={{position: 'absolute', right: 36, top: 84}}><Chip /></div>
        </div>
      </div>
    </Shell>
  );
};

const WhatScene = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <Shell>
      <Audio src={staticFile(narration.what)} volume={0.95} />
      <Header eyebrow="What is it?" title={copy.whatTitle} body={copy.whatBody} frame={frame} />
      <div style={{display: 'flex', gap: 24, marginTop: 50, alignItems: 'center'}}>
        <div style={{flex: '0 0 600px', height: 480, borderRadius: 36, background: 'rgba(255,255,255,0.8)', border: `1px solid ${palette.line}`, boxShadow: palette.shadow, position: 'relative', ...slide(frame, fps, 10)}}>
          <div style={{position: 'absolute', left: 100, top: 90}}><Cat frame={frame} /></div>
          <div style={{position: 'absolute', right: 78, top: 146}}><Chip /></div>
          <div style={{position: 'absolute', left: 270, top: 220, width: 250, height: 12, borderRadius: 999, background: palette.chip, opacity: 0.35}} />
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 18, flex: 1}}>
          <Card title={u('\\u3067\\u304d\\u308b\\u3053\\u3068')} body={copy.whatCan} frame={frame} delay={16} color={palette.coral} />
          <Card title={u('\\u3067\\u304d\\u306a\\u3044\\u3053\\u3068')} body={copy.whatCannot} frame={frame} delay={24} color={palette.chip} />
        </div>
      </div>
    </Shell>
  );
};

const RescueScene = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <Shell>
      <Audio src={staticFile(narration.rescue)} volume={0.95} />
      <Header eyebrow="Why it helps" title={copy.rescueTitle} body={copy.rescueBody} frame={frame} />
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, marginTop: 58}}>
        {copy.flow.map((item, index) => (
          <React.Fragment key={item}>
            <div style={{width: 280, height: 170, borderRadius: 36, background: [palette.peach, palette.blue, palette.mint][index], border: `1px solid ${palette.line}`, boxShadow: palette.shadow, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontSize: 38, fontWeight: 800, ...slide(frame, fps, 8 + index * 10)}}>{item}</div>
            {index < 2 ? <div style={{width: 120, height: 8, borderRadius: 999, background: palette.coral, marginTop: 80, opacity: 0.8}} /> : null}
          </React.Fragment>
        ))}
      </div>
      <div style={{marginTop: 42, borderRadius: 32, background: 'rgba(255,255,255,0.82)', border: `1px solid ${palette.line}`, boxShadow: palette.shadow, padding: '32px 36px', fontSize: 30, lineHeight: 1.65, color: palette.soft, ...slide(frame, fps, 28)}}>{copy.rescueBody}</div>
    </Shell>
  );
};

const BenefitsScene = () => {
  const frame = useCurrentFrame();
  return (
    <Shell>
      <Audio src={staticFile(narration.benefits)} volume={0.95} />
      <Header eyebrow="Benefits" title={copy.benefitsTitle} frame={frame} />
      <div style={{display: 'flex', gap: 22, marginTop: 60}}>
        {copy.benefits.map((item, index) => (
          <Card key={item.title} title={item.title} body={item.body} frame={frame} delay={8 + index * 8} color={[palette.coral, palette.chip, '#57b88f'][index]} />
        ))}
      </div>
    </Shell>
  );
};

const ProcedureScene = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <Shell>
      <Audio src={staticFile(narration.procedure)} volume={0.95} />
      <Header eyebrow="After adoption" title={copy.procedureTitle} frame={frame} />
      <div style={{display: 'grid', gridTemplateColumns: '1fr 520px', gap: 24, marginTop: 50, alignItems: 'start'}}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
          {copy.steps.map((step, index) => (
            <div key={step} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '22px 24px', borderRadius: 24, background: 'rgba(255,255,255,0.86)', border: `1px solid ${palette.line}`, boxShadow: palette.shadow, ...slide(frame, fps, 10 + index * 8)}}>
              <div style={{width: 48, height: 48, borderRadius: '50%', background: palette.coral, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 24}}>{index + 1}</div>
              <div style={{fontSize: 28, lineHeight: 1.45}}>{step}</div>
            </div>
          ))}
        </div>
        <div style={{borderRadius: 32, background: 'rgba(255,255,255,0.84)', border: `1px solid ${palette.line}`, boxShadow: palette.shadow, padding: '30px 30px 34px', display: 'flex', flexDirection: 'column', gap: 18, ...slide(frame, fps, 20)}}>
          <div style={{alignSelf: 'flex-start', padding: '8px 14px', borderRadius: 999, background: palette.mint, fontSize: 20, fontWeight: 700}}>Official note</div>
          <div style={{fontSize: 28, lineHeight: 1.65, color: palette.soft}}>{copy.envNote}</div>
        </div>
      </div>
    </Shell>
  );
};

const OutroScene = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <Shell>
      <Audio src={staticFile(narration.outro)} volume={0.95} />
      <div style={{display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'space-between', gap: 34}}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 26, maxWidth: 980}}>
          <Header eyebrow="Takeaway" title={copy.outroTitle} body={copy.outroBody} frame={frame} />
          <div style={{display: 'flex', gap: 14, flexWrap: 'wrap'}}>
            {[
              u('\\u3084\\u3055\\u3057\\u3044\\u5099\\u3048'),
              u('\\u5bb6\\u65cf\\u3078\\u306e\\u624b\\u304c\\u304b\\u308a'),
              u('\\u305a\\u3063\\u3068\\u5b89\\u5fc3'),
            ].map((tag, index) => (
              <div key={tag} style={{padding: '14px 22px', borderRadius: 999, background: [palette.peach, palette.mint, palette.blue][index], border: `1px solid ${palette.line}`, boxShadow: palette.shadow, fontSize: 26, ...slide(frame, fps, 8 + index * 6)}}>
                {tag}
              </div>
            ))}
          </div>
        </div>
        <div style={{position: 'relative', width: 540, height: 540, borderRadius: '50%', background: 'rgba(255,255,255,0.8)', border: `1px solid ${palette.line}`, boxShadow: palette.shadow}}>
          <div style={{position: 'absolute', left: 112, top: 122}}><Cat frame={frame} sleep /></div>
          <div style={{position: 'absolute', right: 70, top: 92}}><Chip /></div>
        </div>
      </div>
    </Shell>
  );
};

export const RescueCatMicrochipVideo = ({title = copy.title, subtitle = copy.subtitle}) => {
  return (
    <AbsoluteFill style={{backgroundColor: palette.bg}}>
      <Series>
        <Series.Sequence durationInFrames={durations.hero}>
          <HeroScene title={title} subtitle={subtitle} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={durations.what}>
          <WhatScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={durations.rescue}>
          <RescueScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={durations.benefits}>
          <BenefitsScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={durations.procedure}>
          <ProcedureScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={durations.outro}>
          <OutroScene />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
