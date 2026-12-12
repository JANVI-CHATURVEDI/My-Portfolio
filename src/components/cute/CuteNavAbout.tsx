import Image from 'next/image';
import Link from 'next/link';
import { Flower } from './Flower';

/**
 * About as a little stack of polaroids — the personal, photo-album side of the
 * site rather than another project folder.
 */
export default function CuteNavAbout() {
  return (
    <Link
      href="/about"
      className="ct-nav-object ct-nav-photos"
      aria-label="About Janvi"
      title="about"
    >
      <span className="ct-photo-stack" aria-hidden="true">
        <span className="ct-photo ct-photo--back">
          <Image
            src="/images/College Atrium Event with Music Overlay.jpg"
            alt=""
            width={64}
            height={72}
          />
        </span>
        <span className="ct-photo ct-photo--mid">
          <Image src="/images/about-portrait.jpg" alt="" width={64} height={72} />
        </span>
        <span className="ct-photo ct-photo--front">
          <Image src="/images/hero-portrait.jpg" alt="" width={64} height={72} />
        </span>
        <span className="ct-photo-pin">
          <Flower variant="sakura" size={11} rotate={-14} />
        </span>
      </span>
    </Link>
  );
}
