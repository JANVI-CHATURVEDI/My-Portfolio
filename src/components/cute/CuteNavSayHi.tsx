import { EMAIL_URL } from '../../lib/socials';
import { InkMark } from './InkMark';

export default function CuteNavSayHi() {
  return (
    <a
      href={EMAIL_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="ct-nav-object ct-nav-letter"
      aria-label="Say hi by email"
      data-label="say hi"
    >
      <span className="ct-letter" aria-hidden="true">
        <span className="ct-letter-note">
          <span className="ct-letter-lines">
            <i />
            <i />
            <i />
          </span>
          <span className="ct-letter-stamp">
            <InkMark variant="glint" size={9} rotate={12} />
          </span>
        </span>
        <span className="ct-letter-body">
          <span className="ct-letter-flap" />
          <span className="ct-letter-seal">
            <InkMark variant="heart" size={12} rotate={-8} />
          </span>
        </span>
      </span>
    </a>
  );
}
