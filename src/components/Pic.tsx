import Image from 'next/image';
import type { ComponentProps } from 'react';
import { DIMS } from '@/lib/image-dims';

type Props = Omit<ComponentProps<typeof Image>, 'src' | 'width' | 'height' | 'alt'> & {
  /** File name inside /public/images, e.g. "hero.jpg" */
  name: string;
  alt: string;
  /** Parallax strength (0.05 to 0.2). Handled by <Effects />. */
  parallax?: number;
};

/** next/image wrapper that looks up the real pixel size so there is no layout shift. */
export default function Pic({ name, alt, parallax, sizes = '100vw', ...rest }: Props) {
  const dims = DIMS[name];
  if (!dims) throw new Error(`Pic: unknown image "${name}". Add it to /public/images and regenerate image-dims.ts.`);
  return (
    <Image
      src={`/images/${name}`}
      alt={alt}
      width={dims[0]}
      height={dims[1]}
      sizes={sizes}
      data-parallax={parallax}
      {...rest}
    />
  );
}
