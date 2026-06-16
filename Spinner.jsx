import React from 'react';

function Spinner({ text = 'Chargement...' }) {
  return (
    <div className="spinner-wrap">
      <div className="spinner" />
      {text && <p>{text}</p>}
    </div>
  );
}

export default Spinner;
