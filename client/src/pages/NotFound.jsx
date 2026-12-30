import { Link } from 'react-router-dom';
import Logo from '../components/Logo';
import { IconArrowLeft } from '../components/icons';

export default function NotFound() {
  return (
    <div className="not-found">
      <header className="not-found__bar"><Link to="/" className="brand"><Logo /></Link></header>
      <main className="not-found__main">
        <p className="not-found__code" aria-hidden="true">404</p>
        <div>
          <p className="kicker">Error 404</p>
          <h1 className="section-title">This page isn't in the file.</h1>
          <p className="lede">The address you opened doesn't match any page in ResumeLint.</p>
          <Link to="/" className="btn btn--primary btn--lg"><IconArrowLeft size={18} />Back to home</Link>
        </div>
      </main>
    </div>
  );
}
