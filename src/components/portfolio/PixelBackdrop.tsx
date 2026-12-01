'use client';

import { useEffect, useRef } from 'react';

interface PixelBackdropProps {
  src: string;
}

/** Uses sampled project-image colors for an abstract, non-reconstructive pixel field. */
export default function PixelBackdrop({ src }: PixelBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const image = new window.Image();
    const draw = () => {
      const width = 28;
      const height = 20;
      const sample = document.createElement('canvas');
      sample.width = 32;
      sample.height = 20;
      const sampleContext = sample.getContext('2d', { willReadFrequently: true });
      if (!sampleContext) return;

      const scale = Math.max(sample.width / image.naturalWidth, sample.height / image.naturalHeight);
      const cropWidth = sample.width / scale;
      const cropHeight = sample.height / scale;
      sampleContext.drawImage(
        image,
        (image.naturalWidth - cropWidth) / 2,
        (image.naturalHeight - cropHeight) / 2,
        cropWidth,
        cropHeight,
        0,
        0,
        sample.width,
        sample.height,
      );

      const pixels = sampleContext.getImageData(0, 0, sample.width, sample.height).data;
      const palette: string[] = [];
      for (let i = 0; i < pixels.length; i += 4 * 5) {
        palette.push(`rgb(${pixels[i]}, ${pixels[i + 1]}, ${pixels[i + 2]})`);
      }

      let seed = 0;
      for (const char of src) seed = (seed * 31 + char.charCodeAt(0)) >>> 0;
      const random = () => {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        return seed / 4294967296;
      };

      canvas.width = width;
      canvas.height = height;
      context.clearRect(0, 0, width, height);
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          context.fillStyle = palette[Math.floor(random() * palette.length)];
          context.fillRect(x, y, 1, 1);
        }
      }
    };

    image.onload = draw;
    image.src = src;
    if (image.complete && image.naturalWidth) draw();

    return () => {
      image.onload = null;
    };
  }, [src]);

  return <canvas ref={canvasRef} className="v2-archive-pixel-backdrop" aria-hidden="true" />;
}
