
function LoadingSkeleton() {
  return (
    <div className="skeleton-list">
      {[1, 2, 3].map((item) => (
        <div className="skeleton-card" key={item}>
          <div className="skeleton-title"></div>
          <div className="skeleton-description"></div>
          <div className="skeleton-description short"></div>
        </div>
      ))}
    </div>
  );
}

export default LoadingSkeleton;
