import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import clipsJson from "./clips.json";
import { SECTIONS, Shot } from "./timeline";

type Track = { fps: number; scale: number; origin: [number, number]; track: ([number, number, number] | null)[] };
type ClipInfo = { frames: number; width: number; height: number; pointer: Track | null };
const CLIPS = clipsJson as unknown as Record<string, ClipInfo>;

const BG = "#0a0a0b";
const INK = "#f4f4f5";
const QUIET = "#7c7c84";
const OPEN = 84; // frames of the opening title
const END = 150; // frames of the closing title

const fontFaces = `
@font-face { font-family: Geist; font-weight: 400; src: url(${staticFile("fonts/Geist-Regular.woff2")}) format("woff2"); }
@font-face { font-family: Geist; font-weight: 500; src: url(${staticFile("fonts/Geist-Medium.woff2")}) format("woff2"); }
@font-face { font-family: Geist; font-weight: 600; src: url(${staticFile("fonts/Geist-SemiBold.woff2")}) format("woff2"); }
@font-face { font-family: "Geist Mono"; font-weight: 400; src: url(${staticFile("fonts/GeistMono-Regular.woff2")}) format("woff2"); }
`;

const shotLength = (shot: Shot) => {
  const info = CLIPS[shot.clip];
  return Math.max(1, shot.frames ?? info.frames - (shot.from ?? 0));
};

const shotsOf = (only?: string[]) =>
  SECTIONS.filter((s) => !only || only.includes(s.id)).flatMap((s) => s.shots.filter((shot) => CLIPS[shot.clip]));

export const promoLength = (only?: string[]) => OPEN + shotsOf(only).reduce((sum, shot) => sum + shotLength(shot), 0) + END;

// A clip's frame, by number, from its folder of PNGs
const Frames = ({ clip, from }: { clip: string; from: number }) => {
  const frame = useCurrentFrame();
  const info = CLIPS[clip];
  const n = Math.min(info.frames - 1, from + frame);
  return <Img src={staticFile(`clips/${clip}/${String(n).padStart(4, "0")}.png`)} style={{ width: info.width, height: info.height, display: "block" }} />;
};

// macOS's arrow, drawn where the film says the pointer was, pressed a touch smaller
const Cursor = ({ clip, from }: { clip: string; from: number }) => {
  const frame = useCurrentFrame();
  const p = CLIPS[clip].pointer;
  const at = p?.track[Math.min(p.track.length - 1, from + frame)];
  if (!p || !at) return null;
  const x = (at[0] - p.origin[0]) * p.scale;
  const y = (at[1] - p.origin[1]) * p.scale;
  const size = 17 * p.scale;
  return (
    <svg width={size} height={size * 1.5} viewBox="0 0 17 25" style={{ position: "absolute", left: x - size * 0.12, top: y - size * 0.06, transform: `scale(${at[2] ? 0.9 : 1})`, transformOrigin: "10% 6%", filter: "drop-shadow(0 1px 1.5px rgba(0,0,0,0.45))" }}>
      <path d="M1 1 L1 19.5 L5.6 15.3 L8.6 22.3 L11.6 21 L8.7 14.2 L14.8 14.2 Z" fill="#000" stroke="#fff" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
};

// One line of type, two-tone, settling in over a few frames (no blur, no letter-by-letter)
const Line = ({ line, size, delay = 4 }: { line: [string, string]; size: number; delay?: number }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [delay, delay + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ fontFamily: "Geist", fontWeight: 500, fontSize: size, lineHeight: 1.12, color: INK, opacity: t, transform: `translateY(${(1 - t) * 8}px)` }}>
      {line[0]}
      <span style={{ color: QUIET }}>{line[1]}</span>
    </div>
  );
};

const ShotView = ({ shot }: { shot: Shot }) => {
  const info = CLIPS[shot.clip];
  const from = shot.from ?? 0;
  if (shot.layout === "strip") {
    const scale = Math.min(1, 940 / info.height);
    return (
      <AbsoluteFill style={{ background: BG }}>
        <div style={{ position: "absolute", left: 190, top: (1080 - info.height * scale) / 2, width: info.width * scale, height: info.height * scale, overflow: "hidden", borderRadius: 18 }}>
          <div style={{ transform: `scale(${scale})`, transformOrigin: "0 0", position: "relative" }}>
            <Frames clip={shot.clip} from={from} />
            <Cursor clip={shot.clip} from={from} />
          </div>
        </div>
        {shot.line && (
          <div style={{ position: "absolute", left: 190 + info.width * scale + 120, right: 160, top: 0, bottom: 0, display: "flex", alignItems: "center" }}>
            <Line line={shot.line} size={68} />
          </div>
        )}
      </AbsoluteFill>
    );
  }
  const [zx, zy, zw, zh] = shot.layout === "zoom" && shot.zoom ? shot.zoom : [0, 0, info.width, info.height];
  // (the window a little inside the frame, its corners rounded as macOS draws them, and its line
  // of type in the band beneath)
  const scale = Math.min(1720 / zw, 900 / zh);
  const w = zw * scale;
  const h = zh * scale;
  const left = (1920 - w) / 2;
  const top = 34;
  return (
    <AbsoluteFill style={{ background: BG }}>
      <div style={{ position: "absolute", left, top, width: w, height: h, overflow: "hidden", borderRadius: 12 }}>
        <div style={{ transform: `translate(${-zx * scale}px, ${-zy * scale}px) scale(${scale})`, transformOrigin: "0 0", position: "relative" }}>
          <Frames clip={shot.clip} from={from} />
          <Cursor clip={shot.clip} from={from} />
        </div>
      </div>
      {shot.line && (
        <div style={{ position: "absolute", left, right: left, top: top + h, bottom: 0, display: "flex", alignItems: "center" }}>
          <Line line={shot.line} size={40} />
        </div>
      )}
    </AbsoluteFill>
  );
};

const Title = ({ big, small, mono }: { big: string; small: string; mono?: string }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [6, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: BG, alignItems: "center", justifyContent: "center" }}>
      <div style={{ opacity: t, transform: `translateY(${(1 - t) * 10}px)`, textAlign: "center" }}>
        <div style={{ fontFamily: "Geist", fontWeight: 600, fontSize: 132, color: INK, lineHeight: 1 }}>Zia</div>
        <div style={{ fontFamily: "Geist", fontWeight: 500, fontSize: 34, color: QUIET, marginTop: 26 }}>{small}</div>
        {mono && <div style={{ fontFamily: "Geist Mono", fontSize: 24, color: QUIET, marginTop: 40 }}>{mono}</div>}
      </div>
    </AbsoluteFill>
  );
};

export const Promo = ({ only }: { only?: string[] }) => {
  const shots = shotsOf(only);
  let at = OPEN;
  return (
    <AbsoluteFill style={{ background: BG }}>
      <style>{fontFaces}</style>
      <Sequence durationInFrames={OPEN}>
        <Title big="Zia" small="Zen Browser, with a Dia-inspired finish." />
      </Sequence>
      {shots.map((shot, i) => {
        const length = shotLength(shot);
        const start = at;
        at += length;
        return (
          <Sequence key={i} from={start} durationInFrames={length}>
            <ShotView shot={shot} />
          </Sequence>
        );
      })}
      <Sequence from={at} durationInFrames={END}>
        <Title big="Zia" small="A Sine mod for Zen Browser" mono="github.com/z1n-k/zia" />
      </Sequence>
    </AbsoluteFill>
  );
};
