import React, {useEffect, useMemo} from 'react';
import {BufferGeometry, Color, Float32BufferAttribute, Vector3} from 'three';

// The turf and the exposed earth meet at the same uneven rim.
function makeGround() {
  const positions: number[] = [];
  const colors: number[] = [];
  const segments = 40;
  const ring = (radius: number, height: number) => (i: number) => {
    const a = i * Math.PI * 2 / segments;
    const rim = radius * (1 + 0.023 * Math.sin(3*a) + 0.018 * Math.cos(7*a));
    return new Vector3(Math.cos(a)*rim, height, Math.sin(a)*rim*0.81);
  };
  const top = ring(2.43, 0);
  const turf = ring(2.48, -0.09);
  const soil = ring(2.41, -0.21);
  const base = ring(2.27, -0.31);
  const center = new Vector3();
  function triangle(a: Vector3, b: Vector3, c: Vector3, shade: string, value = 1) {
    const color = new Color(shade).multiplyScalar(value);
    for (const vertex of [a,b,c]) {
      positions.push(vertex.x, vertex.y, vertex.z);
      colors.push(color.r, color.g, color.b);
    }
  }
  for (let i = 0; i < segments; i++) {
    const next = (i + 1) % segments;
    const side = (upper: typeof top, lower: typeof top, color: string) => {
      const light = 0.95 + 0.05 * Math.sin(4.7*i);
      triangle(upper(i), upper(next), lower(next), color, light);
      triangle(upper(i), lower(next), lower(i), color, light);
    };
    triangle(center, top(next), top(i), '#7e9360');
    side(top, turf, '#688050');
    side(turf, soil, '#967348');
    side(soil, base, '#775739');
  }
  const mesh = new BufferGeometry();
  mesh.setAttribute('position', new Float32BufferAttribute(positions, 3));
  mesh.setAttribute('color', new Float32BufferAttribute(colors, 3));
  mesh.computeVertexNormals();
  return mesh;
}

const grass = [[-1.95,0.71],[-1.68,-1.12],[1.9,-0.56],[1.29,1.2],[-0.71,1.48]] as const;
export const Ground: React.FC<{amount: number}> = ({amount}) => {
  const geometry = useMemo(makeGround, []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return <group visible={amount > 0} scale={amount}>
    <mesh geometry={geometry} receiveShadow><meshStandardMaterial vertexColors roughness={1}/></mesh>
    {grass.map(([x,z]) => <group key={x} position={[x,0,z]}>
      {[-0.3,0.32].map((lean,i) => <mesh key={lean} rotation={[0,0,lean]} position={[i*0.066,0.065,0]}>
        <coneGeometry args={[0.038,0.19 - i*0.04,3]}/>
        <meshStandardMaterial color="#637d4a" flatShading/>
      </mesh>)}
    </group>)}
  </group>;
};
