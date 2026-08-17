"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

interface LiquidBackgroundProps {
  noiseStrength?: number;
  grainStrength?: number;
  speed?: number;
}

function Plane({
  noiseStrength = 6.0,
  grainStrength = 0.05,
  speed = 0.5,
}: LiquidBackgroundProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const startTimeRef = useRef<number>(performance.now());

  useFrame(() => {
    if (materialRef.current) {
      const elapsed = (performance.now() - startTimeRef.current) * 0.001;
      materialRef.current.uniforms.uTime.value = elapsed * speed;
    }
  });

  return (
    <mesh>
      <planeGeometry args={[10, 10]} />

      <shaderMaterial
        ref={materialRef}
        uniforms={{
          uTime: { value: 0 },
          uNoiseStrength: { value: noiseStrength },
          uGrainStrength: { value: grainStrength },
        }}
        vertexShader={`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          uniform float uTime;
          uniform float uNoiseStrength;
          uniform float uGrainStrength;
          varying vec2 vUv;

          float random(vec2 st) {
            return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
          }

          float noise(vec2 st) {
            vec2 i = floor(st);
            vec2 f = fract(st);
            float a = random(i);
            float b = random(i + vec2(1.0, 0.0));
            float c = random(i + vec2(0.0, 1.0));
            float d = random(i + vec2(1.0, 1.0));
            vec2 u = f * f * (3.0 - 2.0 * f);
            return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
          }

          float fbm(vec2 st) {
            float value = 0.0;
            float amplitude = 0.5;
            float frequency = 1.0;
            for (int i = 0; i < 3; i++) {
              value += amplitude * noise(st * frequency);
              frequency *= 2.0;
              amplitude *= 0.5;
            }
            return value;
          }

          void main() {
            vec2 uv = vUv * 3.0;
            vec2 q = vec2(0.0);
            q.x = fbm(uv + vec2(0.0, uTime * 0.03));
            q.y = fbm(uv + vec2(1.0, uTime * 0.03));

            float n = fbm(uv + q * uNoiseStrength * 0.3);

            // Vintage Paper Color Palette
            vec3 paperBase = vec3(0.92, 0.91, 0.86);   // #EBE9DC
            vec3 paperTone = vec3(0.87, 0.85, 0.80);   // Subtle newsprint tone

            vec3 finalColor = mix(paperBase, paperTone, n);

            // Paper grain noise
            vec2 grainUv = vUv * 800.0;
            float grainSeed = uTime * 6.0;
            float grain = (random(grainUv + fract(grainSeed)) - 0.5) * uGrainStrength;
            
            finalColor += vec3(grain);

            gl_FragColor = vec4(finalColor, 1.0);
          }
        `}
      />
    </mesh>
  );
}

export default function LiquidBackground({
  noiseStrength = 6.0,
  grainStrength = 0.05,
  speed = 0.5,
}: LiquidBackgroundProps) {
  return (
    <div className="absolute inset-0 pointer-events-none opacity-60">
      <Canvas camera={{ position: [0, 0, 2] }}>
        <Plane
          noiseStrength={noiseStrength}
          grainStrength={grainStrength}
          speed={speed}
        />
      </Canvas>
    </div>
  );
}