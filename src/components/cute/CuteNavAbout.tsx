import PreviewImage from '../PreviewImage';
import Link from 'next/link';
import { Flower } from './Flower';

export default function CuteNavAbout() {
  return (
    <Link
      href="/about"
      className="ct-nav-object ct-nav-photos"
      aria-label="About Janvi"
      data-label="about"
    >
      <span className="ct-photo-stack" aria-hidden="true">
        <span className="ct-photo ct-photo--back">
          <PreviewImage
            loading="eager"
            src="/images/College Atrium Event with Music Overlay.jpg"
            alt=""
            width={64}
            height={72}
          />
        </span>
        <span className="ct-photo ct-photo--mid">
          <PreviewImage src="/images/about-portrait.jpg" alt="" width={64} height={72} loading="eager" />
        </span>
        <span className="ct-photo ct-photo--front">
          <PreviewImage src="/images/hero-portrait.jpg" alt="" width={64} height={72} loading="eager" />
        </span>
        <span className="ct-photo-pin">
          <Flower variant="sakura" size={11} rotate={-14} />
        </span>
      </span>
    </Link>
  );
}
