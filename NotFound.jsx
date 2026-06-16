import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="not-found">
      <div className="not-found__num">404</div>
      <h2>Page introuvable</h2>
      <p>La page que tu cherches n'existe pas.</p>
      <Link to="/" className="btn btn--primary">Retour à l'accueil</Link>
    </div>
  );
}

export default NotFound;
