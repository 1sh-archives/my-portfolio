'use client';

import { ReactNode, useCallback, useEffect, useRef, useState } from 'react';

const DURATION = 950; // ms, raise to slow down
let hasPlayed = false; // resets on a full page reload

const vertex = `
attribute vec2 pos;
void main() { gl_Position = vec4(pos, 0.0, 1.0); }`;

const fragment = `
precision mediump float;
uniform vec2 size;
uniform float progress, time;

vec3 palette(float u) {
  vec3 c = vec3(.07,.09,.17); // dark navy
  c = mix(c, vec3(.29,.34,.46), smoothstep(.00,.14,u)); // blue grey
  c = mix(c, vec3(.27,.39,.72), smoothstep(.14,.26,u)); // deep blue
  c = mix(c, vec3(.549,.675,1.0), smoothstep(.26,.38,u)); // #8cacff
  c = mix(c, vec3(.77,.84,1.0), smoothstep(.38,.46,u)); // pale blue
  c = mix(c, vec3(.97,.98,1.0), smoothstep(.46,.52,u)); // white highlight
  c = mix(c, vec3(.549,.675,1.0), smoothstep(.52,.64,u)); // #8cacff
  c = mix(c, vec3(.62,.66,.76), smoothstep(.64,.74,u)); // light grey
  c = mix(c, vec3(.36,.50,.88), smoothstep(.74,.88,u)); // mid blue
  c = mix(c, vec3(.10,.15,.31), smoothstep(.88,1.0,u)); // navy
  return c;
}

void main() {
  vec2 uv = gl_FragCoord.xy / size;
  float x = uv.x
    + .12 * (uv.y - .5)                      // tilt
    + .045 * sin(uv.y * 7.0 + time * 2.0)    // waves
    + .025 * sin(uv.y * 13.0 - time * 3.0);

  float width = 0.9, soft = 0.28;
  float front = progress * 3.4 - 0.65;
  float back = front - width;
  float center = (front + back) * 0.5;

  // thinner bright core beam
  float coreAlpha = (1.0 - smoothstep(front - soft, front + soft, x))
                  * smoothstep(back - soft, back + soft, x);

  // wide, very faint outer glow fading across almost the entire screen
  float dist = abs(x - center);
  float halo = pow(1.0 - smoothstep(0.1, 1.45, dist), 1.6);
  float haloAlpha = halo * 0.26;

  float alpha = clamp(coreAlpha + haloAlpha * (1.0 - coreAlpha), 0.0, 1.0);

  vec3 coreColor = palette(clamp((front - x) / width, 0.0, 1.0));
  vec3 haloColor = mix(vec3(0.24, 0.34, 0.62), vec3(0.549, 0.675, 1.0), 1.0 - smoothstep(0.0, 1.2, dist));
  vec3 color = mix(haloColor, coreColor, coreAlpha);

  // soft moving sheen so it doesn't look flat
  color = mix(color, vec3(1.0), .12 * max(0.0, sin(uv.x * 4.0 + uv.y * 3.0 - time * 1.5)));
  gl_FragColor = vec4(color * alpha, alpha);
}`;

// gentle ease in and out, without a sudden rush in the middle
const ease = (t: number) => 0.5 - Math.cos(Math.PI * t) / 2;

export default function IntroTransition({
  intro,
  children,
  delay = 2500,
  ready,
  onReveal,
}: {
  intro: ReactNode;
  children: ReactNode;
  delay?: number;
  ready?: boolean;
  onReveal?: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef(0);
  const startedRef = useRef(false);
  const [showIntro, setShowIntro] = useState(() => !hasPlayed);

  const reveal = useCallback(
    (startContent = true) => {
      hasPlayed = true;
      setShowIntro(false);
      if (startContent) onReveal?.();
      window.scrollTo(0, 0);
    },
    [onReveal],
  );

  const play = useCallback(() => {
    if (startedRef.current || hasPlayed) return;
    startedRef.current = true;

    const canvas = canvasRef.current;
    const gl = canvas?.getContext('webgl');
    if (!canvas || !gl || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      reveal();
      return;
    }

    const program = gl.createProgram()!;
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      reveal();
      return;
    }
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const pos = gl.getAttribLocation(program, 'pos');
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const size = gl.getUniformLocation(program, 'size');
    const progress = gl.getUniformLocation(program, 'progress');
    const time = gl.getUniformLocation(program, 'time');

    canvas.width = window.innerWidth / 2;
    canvas.height = window.innerHeight / 2;
    gl.viewport(0, 0, canvas.width, canvas.height);

    let elapsed = 0;
    let last: number | undefined;
    const frame = (now: number) => {
      // cap each step so a slow frame pauses the sweep instead of skipping it
      elapsed += Math.min(now - (last ?? now), 34);
      last = now;
      const t = Math.min(elapsed / DURATION, 1);
      gl.uniform2f(size, canvas.width, canvas.height);
      gl.uniform1f(progress, ease(t));
      gl.uniform1f(time, now / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (t >= 0.5 && !hasPlayed) reveal(false); // screen is fully covered here
      if (t < 1) {
        frameRef.current = requestAnimationFrame(frame);
      } else {
        onReveal?.(); // start heavy hero animations after the sweep clears
      }
    };
    frameRef.current = requestAnimationFrame(frame);
  }, [reveal, onReveal]);

  useEffect(() => {
    if (hasPlayed) {
      onReveal?.();
      return;
    }
    if (ready) {
      play();
      return;
    }
    const timer = ready === undefined ? setTimeout(play, delay) : undefined;
    window.addEventListener('click', play);
    window.addEventListener('keydown', play);
    return () => {
      if (timer !== undefined) clearTimeout(timer);
      window.removeEventListener('click', play);
      window.removeEventListener('keydown', play);
    };
  }, [play, delay, ready, onReveal]);

  useEffect(() => () => cancelAnimationFrame(frameRef.current), []);

  return (
    <>
      {showIntro && intro}
      <div
        style={
          showIntro
            ? {
                visibility: 'hidden',
                pointerEvents: 'none',
                height: '100vh',
                overflow: 'hidden',
              }
            : undefined
        }
      >
        {children}
      </div>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 9999,
          pointerEvents: 'none',
          transform: 'translateZ(0)',
        }}
      />
    </>
  );
}
