export function SectionTitle({ id, children }) {
  return (
    <div className="section-title" data-reveal="">
      <h2 id={id}>{children}<span>.</span></h2>
      <div className="title-rule" aria-hidden="true" />
    </div>
  );
}
