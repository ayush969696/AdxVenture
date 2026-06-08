import React from 'react';
import {SvgFromXml} from 'react-native-svg';
import {svgIcons, type BusinessIconName} from '../assets/svgIcons';

type SvgIconProps = {
  name: BusinessIconName;
  size: number;
  color?: string;
  secondaryColor?: string;
};

export function SvgIcon({name, size, color, secondaryColor}: SvgIconProps) {
  return (
    <SvgFromXml
      xml={svgIcons[name]({color, secondaryColor})}
      width={size}
      height={size}
    />
  );
}
