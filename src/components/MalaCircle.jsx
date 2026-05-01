import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

const TOTAL_BEADS = 108;

export default function MalaCircle({ count, onPress }) {
  const radius = 110;
  const center = 130;

  const beads = Array.from({ length: TOTAL_BEADS });

  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onPress}>
      <View>
        <Svg height={260} width={260}>
          {beads.map((_, index) => {
            const angle = (2 * Math.PI * index) / TOTAL_BEADS;

            const x = center + radius * Math.cos(angle);
            const y = center + radius * Math.sin(angle);

            const isActive = index < count;
            const isCurrent = index === count;

            return (
              <Circle
                key={index}
                cx={x}
                cy={y}
                r={isCurrent ? 7 : isActive ? 5 : 4}
                fill={
                  isCurrent
                    ? '#FFFFFF'
                    : isActive
                    ? '#FFD700'
                    : 'rgba(255,255,255,0.15)'
                }
              />
            );
          })}
        </Svg>
      </View>
    </TouchableOpacity>
  );
}