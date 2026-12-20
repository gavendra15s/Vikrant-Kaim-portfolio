export default function Banner({ variant = '', heading, sub }) {
  const cls = variant ? `banner ${variant}` : 'banner ';
  const lines = Array.isArray(heading) ? heading : [heading];
  return (
    <div className={cls}>
      <h1>
        {lines.map((line, i) => (
          <span key={i}>
            {i > 0 && <br />}
            {line}
          </span>
        ))}
      </h1>
      {sub ? <p>{sub}</p> : null}
    </div>
  );
}
