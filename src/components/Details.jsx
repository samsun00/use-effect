import { useEffect, useState } from 'react';

const DETAILS_URL = (id) =>
  `https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/hooks-context/use-effect/data/${id}.json`;

function Details({ info }) {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!info) {
      setDetails(null);
      setError(null);
      return;
    }

    let cancelled = false;
    const controller = new AbortController();

    async function loadDetails() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(DETAILS_URL(info.id), {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Ошибка загрузки данных: ${response.status}`);
        }
        const data = await response.json();
        if (!cancelled) setDetails(data);
      } catch (err) {
        if (err.name === 'AbortError') return;
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadDetails();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [info?.id]);

  if (!info) {
    return (
      <div className="details details--empty">
        Выберите пользователя из списка
      </div>
    );
  }

  if (loading) {
    return <div className="status status--loading">Загрузка данных…</div>;
  }

  if (error) {
    return <div className="status status--error">Ошибка: {error}</div>;
  }

  if (!details) return null;

  const rows = [
    { label: 'City', value: details.details?.city },
    { label: 'Company', value: details.details?.company },
    { label: 'Position', value: details.details?.position },
  ].filter((row) => row.value !== undefined && row.value !== null);

  return (
    <div className="details">
      {details.avatar && (
        <img
          className="details__avatar"
          src={details.avatar}
          alt={details.name}
        />
      )}

      <h2 className="details__name">{details.name}</h2>

      <ul className="details__fields">
        {rows.map((row) => (
          <li key={row.label} className="details__row">
            <span className="details__label">{row.label}:</span>{' '}
            <span className="details__value">{row.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Details;
