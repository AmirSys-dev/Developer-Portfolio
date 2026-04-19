'use client';
import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Environment } from '@react-three/drei';
import * as THREE from 'three';

function RobotHead({ mouseRef }) {
    const groupRef = useRef();
    const leftEyeRef = useRef();
    const rightEyeRef = useRef();
    const antennaGlowRef = useRef();

    useFrame((state) => {
        if (!groupRef.current) return;
        const mx = mouseRef.current.x * 0.3;
        const my = mouseRef.current.y * 0.2;
        groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mx, 0.06);
        groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -my * 0.5, 0.06);

        if (antennaGlowRef.current) {
            antennaGlowRef.current.material.emissiveIntensity = 0.5 + Math.sin(state.clock.elapsedTime * 3) * 0.3;
        }
    });

    return (
        <group ref={groupRef} position={[0, 1.1, 0]}>
            {/* Head */}
            <mesh>
                <boxGeometry args={[0.9, 0.75, 0.8]} />
                <meshStandardMaterial color="#1a1a1a" metalness={0.85} roughness={0.15} />
            </mesh>
            {/* Face visor */}
            <mesh position={[0, 0, 0.41]}>
                <boxGeometry args={[0.72, 0.35, 0.02]} />
                <meshStandardMaterial color="#0a0a0a" metalness={1} roughness={0.05} emissive="#00d4ff" emissiveIntensity={0.08} />
            </mesh>
            {/* Left eye */}
            <mesh ref={leftEyeRef} position={[-0.18, 0.02, 0.42]}>
                <sphereGeometry args={[0.07, 16, 16]} />
                <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={1.5} />
            </mesh>
            {/* Right eye */}
            <mesh ref={rightEyeRef} position={[0.18, 0.02, 0.42]}>
                <sphereGeometry args={[0.07, 16, 16]} />
                <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={1.5} />
            </mesh>
            {/* Antenna base */}
            <mesh position={[0, 0.45, 0]}>
                <cylinderGeometry args={[0.04, 0.06, 0.15]} />
                <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
            </mesh>
            {/* Antenna stick */}
            <mesh position={[0, 0.62, 0]}>
                <cylinderGeometry args={[0.015, 0.015, 0.25]} />
                <meshStandardMaterial color="#2a2a2a" metalness={0.8} roughness={0.2} />
            </mesh>
            {/* Antenna glow tip */}
            <mesh ref={antennaGlowRef} position={[0, 0.78, 0]}>
                <sphereGeometry args={[0.04, 16, 16]} />
                <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={0.8} />
            </mesh>
            {/* Ear panels */}
            <mesh position={[-0.5, 0, 0]}>
                <boxGeometry args={[0.06, 0.3, 0.25]} />
                <meshStandardMaterial color="#111111" metalness={0.9} roughness={0.1} />
            </mesh>
            <mesh position={[0.5, 0, 0]}>
                <boxGeometry args={[0.06, 0.3, 0.25]} />
                <meshStandardMaterial color="#111111" metalness={0.9} roughness={0.1} />
            </mesh>
        </group>
    );
}

function RobotBody({ mouseRef }) {
    const groupRef = useRef();
    const chestGlowRef = useRef();

    useFrame((state) => {
        if (!groupRef.current) return;
        const mx = mouseRef.current.x * 0.15;
        groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mx, 0.04);
        groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.03;

        if (chestGlowRef.current) {
            chestGlowRef.current.material.emissiveIntensity = 0.4 + Math.sin(state.clock.elapsedTime * 2) * 0.2;
        }
    });

    return (
        <group ref={groupRef}>
            {/* Torso */}
            <mesh position={[0, 0.15, 0]}>
                <boxGeometry args={[1, 1.1, 0.65]} />
                <meshStandardMaterial color="#1a1a1a" metalness={0.85} roughness={0.15} />
            </mesh>
            {/* Chest plate */}
            <mesh position={[0, 0.25, 0.33]}>
                <boxGeometry args={[0.6, 0.5, 0.02]} />
                <meshStandardMaterial color="#111111" metalness={0.95} roughness={0.05} />
            </mesh>
            {/* Chest glow circle */}
            <mesh ref={chestGlowRef} position={[0, 0.25, 0.35]}>
                <circleGeometry args={[0.1, 32]} />
                <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={0.6} />
            </mesh>
            {/* Waist */}
            <mesh position={[0, -0.45, 0]}>
                <boxGeometry args={[0.7, 0.2, 0.5]} />
                <meshStandardMaterial color="#111111" metalness={0.9} roughness={0.1} />
            </mesh>
        </group>
    );
}

function RobotArm({ side, mouseRef }) {
    const armRef = useRef();
    const forearmRef = useRef();
    const dir = side === 'left' ? -1 : 1;

    useFrame((state) => {
        if (!armRef.current) return;
        const swing = Math.sin(state.clock.elapsedTime * 1.5 + (side === 'left' ? 0 : Math.PI)) * 0.12;
        armRef.current.rotation.x = THREE.MathUtils.lerp(armRef.current.rotation.x, swing, 0.05);
        const mx = mouseRef.current.x * dir * 0.1;
        armRef.current.rotation.z = THREE.MathUtils.lerp(armRef.current.rotation.z, dir * 0.15 + mx, 0.04);

        if (forearmRef.current) {
            forearmRef.current.rotation.x = THREE.MathUtils.lerp(forearmRef.current.rotation.x, -0.2 + swing * 0.5, 0.04);
        }
    });

    return (
        <group ref={armRef} position={[dir * 0.7, 0.5, 0]}>
            {/* Shoulder joint */}
            <mesh>
                <sphereGeometry args={[0.12, 16, 16]} />
                <meshStandardMaterial color="#222222" metalness={0.9} roughness={0.1} />
            </mesh>
            {/* Upper arm */}
            <mesh position={[dir * 0.05, -0.25, 0]}>
                <boxGeometry args={[0.18, 0.4, 0.18]} />
                <meshStandardMaterial color="#1a1a1a" metalness={0.85} roughness={0.15} />
            </mesh>
            {/* Elbow joint */}
            <group ref={forearmRef} position={[dir * 0.05, -0.5, 0]}>
                <mesh>
                    <sphereGeometry args={[0.08, 16, 16]} />
                    <meshStandardMaterial color="#222222" metalness={0.9} roughness={0.1} />
                </mesh>
                {/* Forearm */}
                <mesh position={[0, -0.22, 0]}>
                    <boxGeometry args={[0.15, 0.35, 0.15]} />
                    <meshStandardMaterial color="#1a1a1a" metalness={0.85} roughness={0.15} />
                </mesh>
                {/* Hand */}
                <mesh position={[0, -0.45, 0]}>
                    <sphereGeometry args={[0.09, 16, 16]} />
                    <meshStandardMaterial color="#111111" metalness={0.9} roughness={0.1} />
                </mesh>
            </group>
        </group>
    );
}

function RobotLeg({ side }) {
    const legRef = useRef();
    const dir = side === 'left' ? -1 : 1;

    useFrame((state) => {
        if (!legRef.current) return;
        const swing = Math.sin(state.clock.elapsedTime * 1.2 + (side === 'left' ? 0 : Math.PI)) * 0.05;
        legRef.current.rotation.x = THREE.MathUtils.lerp(legRef.current.rotation.x, swing, 0.04);
    });

    return (
        <group ref={legRef} position={[dir * 0.22, -0.65, 0]}>
            {/* Hip joint */}
            <mesh>
                <sphereGeometry args={[0.1, 16, 16]} />
                <meshStandardMaterial color="#222222" metalness={0.9} roughness={0.1} />
            </mesh>
            {/* Upper leg */}
            <mesh position={[0, -0.25, 0]}>
                <boxGeometry args={[0.2, 0.4, 0.2]} />
                <meshStandardMaterial color="#1a1a1a" metalness={0.85} roughness={0.15} />
            </mesh>
            {/* Knee */}
            <mesh position={[0, -0.48, 0]}>
                <sphereGeometry args={[0.08, 16, 16]} />
                <meshStandardMaterial color="#222222" metalness={0.9} roughness={0.1} />
            </mesh>
            {/* Lower leg */}
            <mesh position={[0, -0.72, 0]}>
                <boxGeometry args={[0.18, 0.38, 0.18]} />
                <meshStandardMaterial color="#1a1a1a" metalness={0.85} roughness={0.15} />
            </mesh>
            {/* Foot */}
            <mesh position={[0, -0.96, 0.05]}>
                <boxGeometry args={[0.22, 0.08, 0.32]} />
                <meshStandardMaterial color="#111111" metalness={0.9} roughness={0.1} />
            </mesh>
        </group>
    );
}

function Robot({ mouseRef }) {
    return (
        <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.3}>
            <group scale={0.85} position={[0, -0.3, 0]}>
                <RobotHead mouseRef={mouseRef} />
                <RobotBody mouseRef={mouseRef} />
                <RobotArm side="left" mouseRef={mouseRef} />
                <RobotArm side="right" mouseRef={mouseRef} />
                <RobotLeg side="left" />
                <RobotLeg side="right" />
            </group>
        </Float>
    );
}

function Scene({ mouseRef }) {
    return (
        <>
            <ambientLight intensity={0.4} />
            <directionalLight position={[5, 5, 5]} intensity={0.8} />
            <directionalLight position={[-3, 3, -3]} intensity={0.3} color="#00d4ff" />
            <pointLight position={[0, 2, 3]} intensity={0.5} color="#00d4ff" distance={8} />
            <Robot mouseRef={mouseRef} />
            <Environment preset="city" />
        </>
    );
}

export default function Robot3D() {
    const mouseRef = useRef({ x: 0, y: 0 });
    const containerRef = useRef();
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);

        const handleMouseMove = (e) => {
            mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
            mouseRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
        };

        const handleTouchMove = (e) => {
            if (e.touches.length > 0) {
                mouseRef.current.x = (e.touches[0].clientX / window.innerWidth) * 2 - 1;
                mouseRef.current.y = (e.touches[0].clientY / window.innerHeight) * 2 - 1;
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('touchmove', handleTouchMove, { passive: true });
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('touchmove', handleTouchMove);
        };
    }, []);

    if (!isVisible) return null;

    return (
        <div
            ref={containerRef}
            style={{
                width: '100%',
                height: '100%',
                minHeight: '400px',
                position: 'relative',
            }}
        >
            <Canvas
                camera={{ position: [0, 0.5, 4], fov: 45 }}
                style={{ background: 'transparent' }}
                gl={{ alpha: true, antialias: true }}
                dpr={[1, 2]}
            >
                <Scene mouseRef={mouseRef} />
            </Canvas>
        </div>
    );
}
