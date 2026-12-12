// A small 2D character rig drawn in SVG. Joint angles come in as degrees, so the
// Motion It! demo can animate the same figure the editor screen shows.

export type Pose = { head: number; torso: number; upperArmL: number; foreArmL: number; upperArmR: number; foreArmR: number; hop: number };

export const REST: Pose = { head: 0, torso: 0, upperArmL: -10, foreArmL: -6, upperArmR: 10, foreArmR: 6, hop: 0 };

export function Rig({ pose = REST, highlight, scale = 1 }: { pose?: Pose; highlight?: string; scale?: number }) {
  const skin = "#f2c7a5";
  const shirt = "#2547f4";
  const line = (part: string) => (highlight === part ? { stroke: "#171717", strokeWidth: 2.5, strokeDasharray: "4 3" } : {});
  return (
    <g transform={`scale(${scale}) translate(0 ${-pose.hop})`}>
      {/* legs */}
      <rect x="-22" y="40" width="16" height="70" rx="8" fill="#1f2937" />
      <rect x="6" y="40" width="16" height="70" rx="8" fill="#1f2937" />
      <g transform={`rotate(${pose.torso} 0 40)`}>
        {/* torso */}
        <rect x="-34" y="-50" width="68" height="100" rx="22" fill={shirt} {...line("torso")} />
        {/* left arm (viewer's right) */}
        <g transform={`translate(30 -36) rotate(${pose.upperArmL})`}>
          <rect x="-8" y="0" width="16" height="48" rx="8" fill={shirt} {...line("upperArmL")} />
          <g transform={`translate(0 44) rotate(${pose.foreArmL})`}>
            <rect x="-7" y="0" width="14" height="44" rx="7" fill={skin} {...line("foreArmL")} />
            <circle cx="0" cy="46" r="9" fill={skin} />
          </g>
        </g>
        {/* right arm (viewer's left) */}
        <g transform={`translate(-30 -36) rotate(${pose.upperArmR})`}>
          <rect x="-8" y="0" width="16" height="48" rx="8" fill={shirt} {...line("upperArmR")} />
          <g transform={`translate(0 44) rotate(${pose.foreArmR})`}>
            <rect x="-7" y="0" width="14" height="44" rx="7" fill={skin} {...line("foreArmR")} />
            <circle cx="0" cy="46" r="9" fill={skin} />
          </g>
        </g>
        {/* head */}
        <g transform={`translate(0 -58) rotate(${pose.head})`}>
          <rect x="-8" y="-6" width="16" height="14" fill={skin} />
          <circle cx="0" cy="-34" r="32" fill={skin} {...line("head")} />
          <path d="M-32 -40 Q-28 -74 4 -70 Q30 -68 32 -40 Q20 -56 -4 -54 Q-22 -52 -32 -40 Z" fill="#1f2937" />
          <circle cx="-11" cy="-32" r="3.5" fill="#171717" />
          <circle cx="11" cy="-32" r="3.5" fill="#171717" />
          <path d="M-9 -18 Q0 -11 9 -18" stroke="#171717" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
}
