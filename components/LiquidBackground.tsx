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
  noiseStrength = 8.0,
  grainStrength = 0.08,
  speed = 1.0,
}: LiquidBackgroundProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  useFrame(({ clock }) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value =
        clock.getElapsedTime() * speed;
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

            gl_Position =
              projectionMatrix *
              modelViewMatrix *
              vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          uniform float uTime;
          uniform float uNoiseStrength;
          uniform float uGrainStrength;
          varying vec2 vUv;

          float random(vec2 st) {
            return fract(
              sin(dot(st.xy, vec2(12.9898,78.233))) *
              43758.5453123
            );
          }

          float noise(vec2 st) {
            vec2 i = floor(st);
            vec2 f = fract(st);

            float a = random(i);
            float b = random(i + vec2(1.0, 0.0));
            float c = random(i + vec2(0.0, 1.0));
            float d = random(i + vec2(1.0, 1.0));

            vec2 u = f * f * (3.0 - 2.0 * f);

            return mix(a, b, u.x)
              + (c - a) * u.y * (1.0 - u.x)
              + (d - b) * u.x * u.y;
          }

          // Fractal Brownian Motion (FBM) for organic, high-detail liquid distortion
          float fbm(vec2 st) {
            float value = 0.0;
            float amplitude = 0.5;
            float frequency = 1.0;
            for (int i = 0; i < 4; i++) {
              value += amplitude * noise(st * frequency);
              frequency *= 2.0;
              amplitude *= 0.5;
            }
            return value;
          }

          void main() {
            // Scale UVs for noise density
            vec2 uv = vUv * 4.0;

            // Animate domain warping shifts using time
            vec2 q = vec2(0.0);
            q.x = fbm(uv + vec2(0.0, uTime * 0.05));
            q.y = fbm(uv + vec2(1.0, uTime * 0.05));

            vec2 r = vec2(0.0);
            r.x = fbm(uv + q + vec2(1.7, 9.2) + uTime * 0.02);
            r.y = fbm(uv + q + vec2(8.3, 2.8) + uTime * 0.02);

            // Warp domain with noise strength
            float n = fbm(uv + r * uNoiseStrength * 0.5);

            // Generate marble-like wave structure
            float marble = sin(
              (uv.y * 5.0)
              + n * uNoiseStrength
              + uTime * 0.3
            );

            // Create smooth high-contrast mask for dark colors
            float color = smoothstep(-0.3, 0.7, marble);

            // Premium deep slate/ink dark palette
            vec3 finalColor = mix(
              vec3(0.015, 0.015, 0.018), // deep matte black
              vec3(0.11, 0.11, 0.14),     // premium dark slate
              color
            );

            // Dynamic high-frequency grain noise (film grain/static)
            vec2 grainUv = vUv * 1000.0;
            float grainSeed = uTime * 12.0;
            float grain = (random(grainUv + fract(grainSeed)) - 0.5) * uGrainStrength;
            
            // Overlay grain texture onto color
            finalColor += vec3(grain);

            gl_FragColor = vec4(finalColor, 1.0);
          }
        `}
      />
    </mesh>
  );
}

export default function LiquidBackground({
  noiseStrength = 8.0,
  grainStrength = 0.08,
  speed = 1.0,
}: LiquidBackgroundProps) {
  return (
    <div className="absolute inset-0">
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