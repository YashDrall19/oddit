"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { useRef, useMemo, useEffect, Suspense } from "react";
import { Mesh, ShaderMaterial, MathUtils } from "three";
import { sculpture } from "@/lib/sculpture";
type Props = { variant: number; ready: () => void; active: boolean };
function Metal({ variant, ready }: Omit<Props, "active">) {
  const mesh = useRef<Mesh>(null),
    material = useRef<ShaderMaterial>(null);
  const map = useTexture("/art/studio.webp");
  const uniforms = useMemo(
    () => ({ studio: { value: map }, light: { value: 0 } }),
    [map],
  );
  const small = matchMedia("(max-width: 760px)").matches;
  const shape = useMemo(() => sculpture(variant, small), [variant, small]);
  const reveal = useRef(1);
  const pointer = useRef([0, 0]);
  useEffect(() => {
    reveal.current = 0.88;
    const move = (e: PointerEvent) => {
      pointer.current = [
        e.clientX / innerWidth - 0.5,
        e.clientY / innerHeight - 0.5,
      ];
    };
    if (!small) window.addEventListener("pointermove", move);
    const frame = requestAnimationFrame(ready);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
      shape.dispose();
    };
  }, [small, shape, ready]);
  useFrame(({ clock, viewport }, dt) => {
    const m = mesh.current!;
    const t = clock.elapsedTime,
      scroll = Math.min(1, window.scrollY / innerHeight);
    const [x, y] = pointer.current;
    const size = viewport.width * 0.5;
    reveal.current = MathUtils.damp(reveal.current, 1, 7, dt);
    m.scale.setScalar(size * (1 - 0.07 * scroll) * reveal.current);
    m.position.y = (Math.sin(t * 0.88) * 0.018 - scroll * 0.07) * size;
    m.rotation.x = MathUtils.damp(
      m.rotation.x,
      y * 0.38 + Math.sin(t * 0.51) * 0.08,
      4,
      dt,
    );
    m.rotation.y = MathUtils.damp(
      m.rotation.y,
      x * 0.48 + Math.sin(t * 0.37) * 0.13 + scroll * 0.62,
      4,
      dt,
    );
    m.rotation.z =
      (1 - reveal.current) * 1.8 + Math.sin(t * 0.28) * 0.105 - scroll * 0.52;
    material.current!.uniforms.light.value = m.rotation.y * 0.32;
  });
  return (
    <mesh geometry={shape} ref={mesh}>
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={`attribute float shade; varying vec3 N; varying float ao;
 void main(){N=normalMatrix*normal;ao=shade*(0.84+position.z*0.42);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`}
        fragmentShader={`uniform sampler2D studio;uniform float light;varying vec3 N; varying float ao;
 void main(){vec2 uv=mat2(cos(light),-sin(light),sin(light),cos(light))*normalize(N).xy*.498+.5;
 gl_FragColor=vec4(texture2D(studio,uv).rgb*ao,1.);}`}
      />
    </mesh>
  );
}
export default function Scene({ active, ...props }: Props) {
  return (
    <Canvas
      orthographic
      camera={{ position: [0, 0, 5], zoom: 200, far: 3000 }}
      frameloop={active ? "always" : "never"}
      dpr={[1, matchMedia("(max-width:760px)").matches ? 1.2 : 1.65]}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
    >
      <Suspense fallback={null}>
        <Metal {...props} />
      </Suspense>
    </Canvas>
  );
}
