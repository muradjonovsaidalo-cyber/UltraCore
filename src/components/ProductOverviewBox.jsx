import { useStore } from '../context/StoreContext';

export default function ProductOverviewBox({ product }) {
  const { theme } = useStore();
  const isDark = theme === 'dark';

  const rawRating = Number(product?.rating);
  const rating = Number.isFinite(rawRating) && rawRating > 0
    ? Math.min(5, Math.max(0, rawRating))
    : 4.6;
  const fullStars = Math.round(rating);

  const reviewsCount = Array.isArray(product?.reviews) && product.reviews.length > 0
    ? product.reviews.length
    : null;

  const description =
    product?.description?.trim() ||
    `${product?.title || 'Устройство'} — сбалансированное решение в своей категории для повседневной работы, учёбы и мультимедиа.`;

  const cardStyle = {
    marginTop: '16px',
    padding: '18px 20px',
    borderRadius: '16px',
    backgroundColor: isDark ? 'rgba(22, 25, 33, 0.92)' : 'rgba(255, 255, 255, 0.96)',
    border: isDark ? '1px solid rgba(255, 255, 255, 0.12)' : '1px solid rgba(17, 24, 39, 0.1)',
    boxShadow: isDark
      ? '0 8px 24px rgba(0, 0, 0, 0.35)'
      : '0 6px 20px rgba(0, 0, 0, 0.05)',
    color: isDark ? '#f3f4f6' : '#111827',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  };

  const mutedColor = isDark ? '#9ca3af' : '#525866';
  const dividerColor = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(17, 24, 39, 0.08)';

  return (
    <div style={cardStyle}>
      {/* Оценка товара */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          flexWrap: 'wrap',
        }}
      >
        <div>
          <div style={{ fontSize: '12px', fontWeight: 600, color: mutedColor, marginBottom: '4px' }}>
            Оценка товара
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '24px', fontWeight: 800, lineHeight: 1 }}>
              {rating.toFixed(1)}
            </span>
            <span style={{ fontSize: '14px', color: mutedColor }}>/ 5</span>
            <span style={{ fontSize: '18px', letterSpacing: '2px', color: '#f59e0b' }}>
              {'★'.repeat(fullStars)}
              <span style={{ color: isDark ? '#374151' : '#d1d5db' }}>
                {'★'.repeat(5 - fullStars)}
              </span>
            </span>
          </div>
        </div>

        <span
          style={{
            fontSize: '12px',
            fontWeight: 600,
            padding: '5px 10px',
            borderRadius: '999px',
            backgroundColor: isDark ? 'rgba(74, 222, 128, 0.14)' : 'rgba(22, 163, 74, 0.1)',
            color: isDark ? '#4ade80' : '#15803d',
          }}
        >
          {reviewsCount ? `${reviewsCount} отзывов` : 'Высокий рейтинг'}
        </span>
      </div>

      {/* Разделитель */}
      <div style={{ height: '1px', backgroundColor: dividerColor }} />

      {/* Описание товара */}
      <div>
        <div style={{ fontSize: '13px', fontWeight: 700, marginBottom: '6px' }}>
          Описание товара
        </div>
        <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.55, color: mutedColor }}>
          {description}
        </p>
      </div>

      {/* Короткие бейджи снизу */}
      {(product?.brand || product?.warrantyInformation || product?.stock != null) && (
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {product?.brand && (
            <span
              style={{
                fontSize: '12px',
                fontWeight: 600,
                padding: '4px 10px',
                borderRadius: '8px',
                backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(17,24,39,0.05)',
              }}
            >
              Бренд: {product.brand}
            </span>
          )}
          {product?.stock != null && (
            <span
              style={{
                fontSize: '12px',
                fontWeight: 600,
                padding: '4px 10px',
                borderRadius: '8px',
                backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(17,24,39,0.05)',
              }}
            >
              В наличии: {product.stock} шт.
            </span>
          )}
          {product?.warrantyInformation && (
            <span
              style={{
                fontSize: '12px',
                fontWeight: 600,
                padding: '4px 10px',
                borderRadius: '8px',
                backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(17,24,39,0.05)',
              }}
            >
              {product.warrantyInformation}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
