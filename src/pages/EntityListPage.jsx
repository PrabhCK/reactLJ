export default function EntityListPage({ title, eyebrow, items, error, renderItem }) {
  return (
    <section className="content-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
        </div>
      </div>
      {error ? <div className="error-box">{error}</div> : null}
      {items.length ? (
        <div className="detail-grid">
          {items.map((item, index) => (
            <div key={index} className="detail-card">
              {renderItem(item)}
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">No records returned from the API.</div>
      )}
    </section>
  );
}
