import {
  AbsoluteFill,
  Composition,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

/**
 * Komposisi uji gaya Sejarah Indonesia (Gaya #4 Diorama Kertas Miniatur):
 * vertikal 1080x1920, 30fps, 15 detik (450 frame).
 * Semua visual dibuat dari bentuk CSS murni — tanpa aset eksternal, tanpa audio.
 */

export const MyComposition = () => {
  return (
    <Composition
      id="SejarahIndonesiaTest"
      component={SiTestScene}
      durationInFrames={450}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{}}
    />
  );
};

const CREAM = "#F7EBD3";
const SUN = "#F2B705";
const HILL_FAR = "#A9BC8B";
const HILL_MID = "#7FA36B";
const HILL_NEAR = "#5C7F4E";
const TRUNK = "#8A5A33";
const LEAF = "#3E6B34";
const ROOF = "#B5533C";
const WALL = "#F3E2C7";
const INK = "#2E2A26";

const SiTestScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();

  // Push-in pelan sepanjang video (ciri gaya SI)
  const zoom = interpolate(frame, [0, durationInFrames], [1, 1.06]);

  // Matahari turun pelan
  const sunY = interpolate(frame, [0, durationInFrames], [0, 40]);

  // Awan melayang
  const cloudX = interpolate(frame, [0, durationInFrames], [-220, 1150]);

  // Burung melintas
  const birdX = interpolate(frame, [0, durationInFrames], [-120, 1180]);
  const birdY = 260 + Math.sin(frame / 18) * 24;

  // Pohon bergoyang pelan
  const sway = Math.sin(frame / 28) * 1.6;

  // Kartu judul: masuk dengan spring, keluar di detik ~6
  const titleIn = spring({ frame: frame - 15, fps, config: { damping: 100 } });
  const titleOut = interpolate(frame, [165, 195], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleOpacity = Math.min(titleIn, titleOut);
  const titleY = interpolate(titleIn, [0, 1], [60, 0]);

  // Subjudul muncul sedikit setelah judul
  const subIn = spring({ frame: frame - 45, fps, config: { damping: 100 } });

  return (
    <AbsoluteFill style={{ backgroundColor: CREAM, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `scale(${zoom})`,
          transformOrigin: "center",
        }}
      >
        {/* Langit kertas + matahari */}
        <div
          style={{
            position: "absolute",
            top: 150 + sunY,
            right: 130,
            width: 220,
            height: 220,
            borderRadius: "50%",
            backgroundColor: SUN,
            boxShadow: "0 0 0 26px rgba(242,183,5,0.18)",
          }}
        />
        {/* Awan kertas */}
        <div
          style={{
            position: "absolute",
            top: 300,
            left: cloudX,
            width: 300,
            height: 90,
            borderRadius: 45,
            backgroundColor: "#FFFDF6",
            boxShadow: "60px 30px 0 -6px #FFFDF6, 130px -6px 0 -10px #FFFDF6",
          }}
        />

        {/* Bukit berlapis (parallax ringan via offset berbeda) */}
        <div
          style={{
            position: "absolute",
            left: -200,
            bottom: 620,
            width: 1500,
            height: 500,
            borderRadius: "50%",
            backgroundColor: HILL_FAR,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: -260,
            bottom: 420,
            width: 1620,
            height: 560,
            borderRadius: "50%",
            backgroundColor: HILL_MID,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: -200,
            bottom: 180,
            width: 1500,
            height: 560,
            borderRadius: "50%",
            backgroundColor: HILL_NEAR,
          }}
        />

        {/* Paviliun / rumah kebun bergaya kertas */}
        <div style={{ position: "absolute", left: 620, bottom: 470 }}>
          <div
            style={{
              width: 260,
              height: 190,
              backgroundColor: WALL,
              border: `6px solid ${INK}`,
              borderTop: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: -110,
              left: -40,
              width: 0,
              height: 0,
              borderLeft: "170px solid transparent",
              borderRight: "170px solid transparent",
              borderBottom: `120px solid ${ROOF}`,
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 60,
              left: 100,
              width: 60,
              height: 130,
              backgroundColor: INK,
            }}
          />
        </div>

        {/* Pohon kertas bergoyang */}
        <div
          style={{
            position: "absolute",
            left: 130,
            bottom: 430,
            transform: `rotate(${sway}deg)`,
            transformOrigin: "bottom center",
          }}
        >
          <div
            style={{
              width: 34,
              height: 220,
              backgroundColor: TRUNK,
              margin: "0 auto",
            }}
          />
          <div
            style={{
              width: 260,
              height: 260,
              borderRadius: "50%",
              backgroundColor: LEAF,
              marginTop: -320,
              boxShadow:
                "-70px 40px 0 -20px #4A7A3E, 70px 40px 0 -20px #35632C",
            }}
          />
        </div>

        {/* Burung */}
        <div
          style={{
            position: "absolute",
            left: birdX,
            top: birdY,
            fontSize: 64,
            color: INK,
            fontFamily: "Georgia, serif",
          }}
        >
          ⌄
        </div>

        {/* Rumput depan */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 200,
            backgroundColor: "#4A7A3E",
            borderTop: `8px solid ${INK}`,
          }}
        />
      </AbsoluteFill>

      {/* Kartu judul */}
      <div
        style={{
          position: "absolute",
          top: 700,
          left: 90,
          right: 90,
          backgroundColor: "#FFFDF6",
          border: `6px solid ${INK}`,
          boxShadow: "14px 14px 0 rgba(46,42,38,0.9)",
          padding: "56px 44px",
          transform: `translateY(${titleY}px) rotate(-1deg)`,
          opacity: titleOpacity,
        }}
      >
        <div
          style={{
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontSize: 96,
            fontWeight: 700,
            lineHeight: 1.05,
            color: INK,
            textAlign: "center",
          }}
        >
          KEBUN RAYA
          <br />
          BOGOR
        </div>
        <div
          style={{
            marginTop: 28,
            fontFamily: "Georgia, serif",
            fontSize: 44,
            color: ROOF,
            textAlign: "center",
            opacity: subIn,
          }}
        >
          Sejarah Indonesia — Hari 149
        </div>
      </div>

      {/* Watermark sepanjang video */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 36,
          textAlign: "center",
          fontFamily: "Georgia, serif",
          fontSize: 30,
          color: "#FFFDF6",
          textShadow: "0 2px 6px rgba(0,0,0,0.55)",
          letterSpacing: 1,
        }}
      >
        Sejarah Indonesia • IG @sejarahindonesia19 • YT @infosejarahindo
      </div>
    </AbsoluteFill>
  );
};
