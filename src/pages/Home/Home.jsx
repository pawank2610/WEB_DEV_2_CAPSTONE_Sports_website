import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from "recharts";
import { LEADERBOARD } from "../../data/mockData";
import styles from "./Home.module.css";

function Home() {
  const players = useSelector((s) => s.players.all);
  const teams = useSelector((s) => s.teams.all);
  const matches = useSelector((s) => s.matches.all);
  const favCount = useSelector((s) => s.players.favourites.length);

  const totalRuns = players.reduce((sum, p) => sum + p.runs, 0);
  const totalWickets = players.reduce((sum, p) => sum + p.wickets, 0);

  const chartData = players
    .slice()
    .sort((a, b) => b.runs - a.runs)
    .slice(0, 6)
    .map((p) => ({ name: p.name.split(" ").pop(), runs: p.runs }));

  return (
    <div className={styles.page}>
      {/* Hero */}
      <div className={styles.hero}>
        <div className={styles.heroText}>
          <h1 className={styles.heroTitle}>
            IPL <span className={styles.heroAccent}>Stats</span>
            <br />
            Xplorer
          </h1>
          <p className={styles.heroSub}>
            Explore player profiles, compare legends, track match results and
            team standings — all in one place.
          </p>
          <div className={styles.heroBtns}>
            <Link to="/players" className={styles.btnPrimary}>
              Browse Players
            </Link>
            <Link to="/compare" className={styles.btnSecondary}>
              Compare Players
            </Link>
          </div>
        </div>
        <div className={styles.heroBg}>🏏</div>
      </div>

      {/* Stats summary cards */}
      <div className={styles.statsGrid}>
        {[
          { icon: "👤", num: players.length, label: "Players" },
          { icon: "🏟️", num: teams.length, label: "Teams" },
          { icon: "📅", num: matches.length, label: "Matches" },
          { icon: "🏃", num: totalRuns.toLocaleString(), label: "Total Runs" },
          { icon: "🎯", num: totalWickets, label: "Total Wickets", accent: true },
        ].map((s) => (
          <div key={s.label} className={`${styles.statCard} ${s.accent ? styles.accentCard : ""}`}>
            <span className={styles.statIcon}>{s.icon}</span>
            <div>
              <p className={styles.statNum}>{s.num}</p>
              <p className={styles.statLabel}>{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts + leaderboard row */}
      <div className={styles.chartsRow}>
        <div className={styles.chartBox}>
          <h2 className={styles.chartTitle}>Top Run Scorers</h2>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={chartData} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="name" stroke="var(--text2)" tick={{ fontSize: 11 }} />
              <YAxis stroke="var(--text2)" tick={{ fontSize: 11 }} />
              <Tooltip
                contentStyle={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: "8px",
                  color: "var(--text)",
                }}
              />
              <Bar dataKey="runs" fill="var(--accent)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className={styles.leaderBox}>
          <h2 className={styles.chartTitle}>Wicket Takers</h2>
          <div className={styles.leaderList}>
            {LEADERBOARD.topWicketTakers.map((r) => (
              <div key={r.rank} className={styles.leaderRow}>
                <span className={styles.rank}>#{r.rank}</span>
                <div className={styles.leaderInfo}>
                  <span className={styles.leaderName}>{r.name}</span>
                  <span className={styles.leaderTeam}>{r.team}</span>
                </div>
                <span className={styles.leaderStat}>{r.wickets} wkts</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation cards */}
      <div className={styles.navCards}>
        {[
          { to: "/players", icon: "👤", title: "Players", desc: "Browse all player profiles with stats and ratings" },
          { to: "/teams", icon: "🏟️", title: "Teams", desc: "Explore IPL franchise records and win rates" },
          { to: "/matches", icon: "📅", title: "Matches", desc: "View recent match results and highlights" },
          { to: "/favourites", icon: "⭐", title: `Favourites (${favCount})`, desc: "Access your bookmarked players quickly" },
        ].map((c) => (
          <Link key={c.to} to={c.to} className={styles.navCard}>
            <span className={styles.navCardIcon}>{c.icon}</span>
            <h3 className={styles.navCardTitle}>{c.title}</h3>
            <p className={styles.navCardDesc}>{c.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;
