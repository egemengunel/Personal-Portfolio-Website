import { Link } from 'react-router-dom';
import '@fontsource/instrument-serif/400.css';
import '@fontsource-variable/geist/wght.css';
import './lab/home/home.css';
import { NAME } from '../data/pages';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function NotFound() {
  useDocumentMeta({ title: `Page not found · ${NAME}`, description: 'That page does not exist.', path: '/' });

  return (
    <main className="lh not-found">
      <h1>Page not found</h1>
      <p>That link does not point anywhere on this site.</p>
      <p className="links">
        <Link to="/">Go to the homepage</Link>
      </p>
    </main>
  );
}
