'use client';

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import type { RefObject } from 'react';

/**
 * Garis jejak (trail line) yang menghubungkan seluruh titik lokasi.
 *
 * Garis dasar digambar putus-putus seperti rute di peta topografi; garis
 * amber di atasnya "terisi" mengikuti posisi scroll — memberi kesan langkah
 * kaki yang sedang menyusuri kronologi perjalanan.
 */
export function TrailLine({
  containerRef,
}: {
  containerRef: RefObject<HTMLElement>;
}) {
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'end 0.55'],
    // Ref-nya dibuat di komponen induk, jadi belum terpasang saat layout
    // effect komponen ini jalan. Tanpa opsi ini, framer-motion mengukur
    // elemen yang masih null dan progresnya tersangkut di 0.
    layoutEffect: false,
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const headTop = useTransform(progress, (latest) => `${latest * 100}%`);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute bottom-0 left-[11px] top-0 w-px sm:left-[15px]"
    >
      {/* Rute yang belum ditempuh */}
      <div className="absolute inset-0 w-px [background:repeating-linear-gradient(to_bottom,rgba(22,48,43,0.28)_0_6px,transparent_6px_12px)]" />

      {/* Rute yang sudah ditempuh */}
      <motion.div
        className="absolute inset-x-0 top-0 h-full origin-top bg-gradient-to-b from-surya via-surya to-pagi"
        style={{ scaleY: reduceMotion ? 1 : progress }}
      />

      {/* Kepala jejak — titik kecil yang bergerak di ujung garis */}
      {reduceMotion ? null : (
        <motion.span
          className="absolute -left-[3px] block h-[7px] w-[7px] rounded-full bg-surya shadow-[0_0_0_4px_rgba(232,155,60,0.22)]"
          style={{ top: headTop }}
        />
      )}
    </div>
  );
}
