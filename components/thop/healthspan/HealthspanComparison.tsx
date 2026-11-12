export function HealthspanComparison() {
  return (
    <div className="healthspan-compare healthspan-ink">
      <div className="healthspan-row">
        <span>LIFESPAN</span>
        <div className="healthspan-track">
          <i className="healthspan-life" />
        </div>
      </div>
      <div className="healthspan-row">
        <span>HEALTHSPAN</span>
        <div className="healthspan-track">
          <i className="healthspan-health" />
          <b className="healthspan-gap">THE GAP</b>
        </div>
      </div>
    </div>
  );
}
