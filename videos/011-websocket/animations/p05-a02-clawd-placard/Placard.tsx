import React, {useEffect, useMemo} from 'react';
import {CanvasTexture, SRGBColorSpace} from 'three';

// Marker strokes on the face of the cardboard. The spelling is part of the gag.
const strokes = {
  П: ['M7 88 L9 14 L53 11 L55 86'],
  А: ['M3 88 L28 10 L36 9 L59 86', 'M13 64 L49 61'],
  М: ['M4 88 L5 13 L31 57 L55 11 L60 88'],
  Г: ['M9 88 L10 14 L53 12'],
  И: ['M5 13 L7 87 L53 13 L55 87'],
  Т: ['M2 14 L59 11', 'M31 14 L30 88'],
  Е: ['M54 13 L9 14 L9 86 L55 84', 'M10 49 L45 47'],
} as const;
const lettering = [
  ['П', -0.027], ['А', 0.025], ['М', -0.026], ['А', 0.012],
  ['Г', -0.033], ['И', 0.025], ['Т', -0.015], ['Е', 0.031],
] as const;

function drawCardboard() {
  const canvas = document.createElement('canvas');
  canvas.width = 1248;
  canvas.height = 360;
  const ink = canvas.getContext('2d');
  if (!ink) throw new Error('Cannot draw the Clawd placard');
  const paper = ink.createLinearGradient(0, 0, canvas.width, canvas.height);
  paper.addColorStop(0, '#f3deb4');
  paper.addColorStop(0.64, '#edd1a1');
  paper.addColorStop(1, '#dbb581');
  ink.fillStyle = paper;
  ink.fillRect(0, 0, canvas.width, canvas.height);
  ink.strokeStyle = '#352424';
  ink.lineWidth = 9;
  ink.lineCap = 'round';
  ink.lineJoin = 'round';
  lettering.forEach(([letter, tilt], i) => {
    ink.save();
    ink.translate(54 + 145 * i, 72 + (i % 3) * 3);
    ink.scale(1.91, 2.24);
    ink.rotate(tilt);
    for (const stroke of strokes[letter]) ink.stroke(new Path2D(stroke));
    ink.restore();
  });
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

export const Placard: React.FC = () => {
  const face = useMemo(drawCardboard, []);
  useEffect(() => () => face.dispose(), [face]);
  // Origin at the foot of the stake so planting and lifting share a fixed contact point.
  return <group rotation={[0,0,0.024]}>
    <mesh position={[0,1.25,-0.06]} castShadow>
      <boxGeometry args={[0.11,2.60,0.07]}/>
      <meshStandardMaterial color="#ae784b" roughness={0.95}/>
    </mesh>
    <group position={[0,2.64,0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.72,0.79,0.06]}/>
        <meshStandardMaterial color="#bd9060" roughness={1}/>
      </mesh>
      <mesh position={[0,0,0.031]}>
        <planeGeometry args={[2.72,0.79]}/>
        <meshBasicMaterial map={face} toneMapped={false}/>
      </mesh>
    </group>
  </group>;
};
