import React from "react";

import Svg, {
  Circle,
} from "react-native-svg";

type Props = {
  progress: number;
  color: string;
};

export default function ProgressRing({
  progress,
  color,
}: Props) {
  const size = 120;

  const strokeWidth = 10;

  const radius =
    (size - strokeWidth) / 2;

  const circumference =
    radius * 2 * Math.PI;

  const dashOffset =
    circumference -
    (circumference * progress) / 100;

  return (
    <Svg
      width={size}
      height={size}
    >
      {/* BACKGROUND */}

      <Circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="#e5e5e5"
        strokeWidth={strokeWidth}
        fill="none"
      />

      {/* PROGRESS */}

      <Circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke={color}
        strokeWidth={strokeWidth}
        fill="none"
        strokeDasharray={`${circumference} ${circumference}`}
        strokeDashoffset={dashOffset}
        strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
    </Svg>
  );
}