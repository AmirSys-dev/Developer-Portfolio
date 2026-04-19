'use client';
import styles from './MorphingBlob.module.css';

export default function MorphingBlob({
    color = 'rgba(232, 67, 147, 0.15)',
    size = 400,
    position = { top: '20%', left: '10%' }
}) {
    return (
        <div
            className={styles.blob}
            style={{
                background: color,
                width: size,
                height: size,
                ...position
            }}
        />
    );
}
