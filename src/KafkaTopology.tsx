import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const NODE_STYLE: React.CSSProperties = {
  borderRadius: 12,
  border: "2px solid #334155",
  backgroundColor: "#1e293b",
  color: "#f8fafc",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  fontFamily: "system-ui, sans-serif",
  boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
};

const AnimatedDot: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  startFrame: number;
  duration: number;
  color: string;
}> = ({ x1, y1, x2, y2, startFrame, duration, color }) => {
  const frame = useCurrentFrame();
  const loopFrame = (frame - startFrame) % (duration + 20);
  if (frame < startFrame || loopFrame < 0 || loopFrame > duration) return null;

  const progress = interpolate(loopFrame, [0, duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cx = interpolate(progress, [0, 1], [x1, x2]);
  const cy = interpolate(progress, [0, 1], [y1, y2]);

  return <circle cx={cx} cy={cy} r={8} fill={color} filter="url(#glow)" />;
};

export const KafkaTopology: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animasi muncul (fade + scale) untuk tiap layer
  const producerIn = spring({ frame, fps, config: { damping: 14 } });
  const clusterIn = spring({ frame: frame - 15, fps, config: { damping: 14 } });
  const consumerIn = spring({
    frame: frame - 30,
    fps,
    config: { damping: 14 },
  });

  // Animasi garis penghubung
  const line1Opacity = interpolate(frame, [20, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line2Opacity = interpolate(frame, [40, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0f172a",
        fontFamily: "system-ui, sans-serif",
        color: "#f8fafc",
      }}
    >
      {/* Judul */}
      <div
        style={{
          position: "absolute",
          top: 50,
          width: "100%",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: 48, margin: 0, fontWeight: 700 }}>
          Apache Kafka Architecture
        </h1>
        <p style={{ fontSize: 22, color: "#94a3b8", marginTop: 8 }}>
          Event Streaming Topology
        </p>
      </div>

      {/* SVG Layer untuk Garis & Animasi Paket Pesan */}
      <svg
        width="1920"
        height="1080"
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Producer -> Partitions */}
        <g opacity={line1Opacity} stroke="#38bdf8" strokeWidth={3} fill="none">
          <line x1={380} y1={370} x2={760} y2={420} strokeDasharray="8 6" />
          <line x1={380} y1={540} x2={760} y2={540} strokeDasharray="8 6" />
          <line x1={380} y1={710} x2={760} y2={660} strokeDasharray="8 6" />
        </g>

        {/* Partitions -> Consumers */}
        <g opacity={line2Opacity} stroke="#a78bfa" strokeWidth={3} fill="none">
          <line x1={1160} y1={420} x2={1540} y2={370} strokeDasharray="8 6" />
          <line x1={1160} y1={540} x2={1540} y2={540} strokeDasharray="8 6" />
          <line x1={1160} y1={660} x2={1540} y2={710} strokeDasharray="8 6" />
        </g>

        {/* Paket Pesan Producer -> Broker */}
        <AnimatedDot
          x1={380}
          y1={370}
          x2={760}
          y2={420}
          startFrame={35}
          duration={45}
          color="#38bdf8"
        />
        <AnimatedDot
          x1={380}
          y1={540}
          x2={760}
          y2={540}
          startFrame={45}
          duration={45}
          color="#38bdf8"
        />
        <AnimatedDot
          x1={380}
          y1={710}
          x2={760}
          y2={660}
          startFrame={55}
          duration={45}
          color="#38bdf8"
        />

        {/* Paket Pesan Broker -> Consumer */}
        <AnimatedDot
          x1={1160}
          y1={420}
          x2={1540}
          y2={370}
          startFrame={65}
          duration={45}
          color="#a78bfa"
        />
        <AnimatedDot
          x1={1160}
          y1={540}
          x2={1540}
          y2={540}
          startFrame={75}
          duration={45}
          color="#a78bfa"
        />
        <AnimatedDot
          x1={1160}
          y1={660}
          x2={1540}
          y2={710}
          startFrame={85}
          duration={45}
          color="#a78bfa"
        />
      </svg>

      {/* Layer 1: Producers */}
      <div
        style={{
          position: "absolute",
          left: 160,
          top: 290,
          transform: `scale(${producerIn})`,
          display: "flex",
          flexDirection: "column",
          gap: 50,
        }}
      >
        {["Producer 1", "Producer 2", "Producer 3"].map((name) => (
          <div
            key={name}
            style={{
              ...NODE_STYLE,
              width: 220,
              height: 120,
              borderColor: "#38bdf8",
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 600 }}>{name}</div>
            <div style={{ fontSize: 14, color: "#94a3b8", marginTop: 6 }}>
              Publish Events
            </div>
          </div>
        ))}
      </div>

      {/* Layer 2: Kafka Cluster & Topic */}
      <div
        style={{
          position: "absolute",
          left: 720,
          top: 260,
          width: 480,
          height: 560,
          borderRadius: 20,
          border: "2px dashed #475569",
          backgroundColor: "rgba(30, 41, 59, 0.5)",
          transform: `scale(${clusterIn})`,
          padding: 32,
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            textAlign: "center",
            fontSize: 24,
            fontWeight: 700,
            color: "#22c55e",
            marginBottom: 24,
          }}
        >
          Kafka Cluster (Topic: orders)
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
          {["Partition 0", "Partition 1", "Partition 2"].map((part, i) => (
            <div
              key={part}
              style={{
                ...NODE_STYLE,
                width: "100%",
                height: 110,
                borderColor: "#22c55e",
                backgroundColor: "#0f172a",
              }}
            >
              <div style={{ fontSize: 20, fontWeight: 600 }}>{part}</div>
              <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                {[0, 1, 2, 3, 4].map((offset) => (
                  <div
                    key={offset}
                    style={{
                      width: 36,
                      height: 24,
                      borderRadius: 4,
                      backgroundColor: "#166534",
                      fontSize: 12,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {offset + i * 5}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Layer 3: Consumer Group */}
      <div
        style={{
          position: "absolute",
          left: 1500,
          top: 260,
          width: 300,
          height: 560,
          borderRadius: 20,
          border: "2px dashed #6d28d9",
          backgroundColor: "rgba(30, 41, 59, 0.4)",
          transform: `scale(${consumerIn})`,
          padding: 32,
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontSize: 20,
            fontWeight: 700,
            color: "#a78bfa",
            marginBottom: 24,
          }}
        >
          Consumer Group
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 46 }}>
          {["Consumer 1", "Consumer 2", "Consumer 3"].map((name) => (
            <div
              key={name}
              style={{
                ...NODE_STYLE,
                width: 220,
                height: 110,
                borderColor: "#a78bfa",
              }}
            >
              <div style={{ fontSize: 20, fontWeight: 600 }}>{name}</div>
              <div style={{ fontSize: 14, color: "#94a3b8", marginTop: 6 }}>
                Read Offset
              </div>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
