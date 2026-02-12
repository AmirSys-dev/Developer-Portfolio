'use client';
import styles from './SkeletonLoader.module.css';

export default function SkeletonLoader({
    width = '100%',
    height = 20,
    borderRadius = 8,
    count = 1
}) {
    return (
        <>
            {Array.from({ length: count }).map((_, i) => (
                <div
                    key={i}
                    className={styles.skeleton}
                    style={{
                        width,
                        height,
                        borderRadius,
                        marginBottom: i < count - 1 ? 8 : 0
                    }}
                />
            ))}
        </>
    );
}
