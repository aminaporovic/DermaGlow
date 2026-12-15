// Dugme u Bootstrap stilu. Boja je naziv Bootstrap boje, npr. primary ili outline-secondary.
function Dugme({ tekst, klik, boja = 'primary', tip = 'button', malo, iskljuceno }) {
  const klase = 'btn btn-' + boja + (malo ? ' btn-sm' : '');

  return (
    <button type={tip} className={klase} onClick={klik} disabled={iskljuceno}>
      {tekst}
    </button>
  );
}

export default Dugme;
