import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { toggleFavourite } from "../../store/playersSlice";
import { getRoleColor } from "../../utils/helpers";
import styles from "./Favourites.module.css";

function Favourites() {
  const dispatch = useDispatch();
  // FIX: read from state.players.favourites
  const favourites = useSelector((s) => s.players.favourites);

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>FAVOURITES</h1>
        {favourites.length > 0 && (
          <span className={styles.count}>{favourites.length} saved</span>
        )}
      </div>

      {favourites.length === 0 ? (
        <div className={styles.empty}>
          <span>⭐</span>
          <p>No favourites yet</p>
          <p className={styles.emptySub}>
            Go to Players and star the ones you love
          </p>
          <Link to="/players" className={styles.goBtn}>
            Browse Players
          </Link>
        </div>
      ) : (
        <div className={styles.list}>
          {favourites.map((player) => (
            <div key={player.id} className={styles.row}>
              <div className={styles.avatar}>{player.image}</div>
              <div className={styles.info}>
                <p className={styles.name}>{player.name}</p>
                <p className={styles.team}>{player.team}</p>
              </div>
              <span
                className={styles.role}
                style={{
                  background: getRoleColor(player.role) + "22",
                  color: getRoleColor(player.role),
                }}
              >
                {player.role}
              </span>
              <div className={styles.miniStats}>
                <span>
                  Runs: <strong>{player.runs.toLocaleString()}</strong>
                </span>
                <span>
                  Wickets: <strong>{player.wickets}</strong>
                </span>
                <span>
                  Rating: <strong>{player.rating}</strong>
                </span>
              </div>
              <div className={styles.actions}>
                <Link to={`/players/${player.id}`} className={styles.viewBtn}>
                  View →
                </Link>
                <button
                  className={styles.removeBtn}
                  onClick={() => dispatch(toggleFavourite(player.id))}
                  title="Remove from favourites"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favourites;
