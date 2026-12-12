import { EMAIL_URL } from '../../lib/socials';
import { Flower } from './Flower';

/**
 * Say hi as a sealed letter — the envelope opens and a short note rises out
 * on hover, instead of reusing the project folder.
 */
export default function CuteNavSayHi() {
  return (
    <a
      href={EMAIL_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="ct-nav-object ct-nav-letter"
      aria-label="Say hi by email"
      title="say hi"
    >
      <span className="ct-letter" aria-hidden="true">
        <span className="ct-letter-note">
          <span className="ct-letter-lines">
            <i />
            <i />
            <i />
          </span>
          <span className="ct-letter-bloom">
            <Flower variant="sakura" size={9} rotate={12} />
          </span>
        </span>
        <span className="ct-letter-body">
          <span className="ct-letter-flap" />
          <span className="ct-letter-seal">
            <Flower variant="pink-layered" size={12} rotate={-8} />
          </span>
        </span>
      </span>
    </a>
  );
}
