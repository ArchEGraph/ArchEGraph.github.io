async function loadJson(path) {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Failed to load ${path}: ${response.status}`);
  }
  return response.json();
}

function renderStats(stats) {
  const root = document.getElementById("stats-grid");
  root.innerHTML = stats
    .map(
      (item) => `
        <article class="stat-card">
          <div>${item.label}</div>
          <strong>${item.value}</strong>
        </article>
      `
    )
    .join("");
}

function renderModalities(modalities) {
  const root = document.getElementById("modality-list");
  root.innerHTML = modalities
    .map(
      (item) => `
        <article class="modality-card">
          <h3>${item.name}</h3>
          <p>${item.description}</p>
        </article>
      `
    )
    .join("");
}

function renderSplits(splits) {
  const root = document.getElementById("split-table-body");
  root.innerHTML = splits
    .map(
      (item) => `
        <tr>
          <td>${item.name}</td>
          <td>${item.rows}</td>
          <td>${item.use}</td>
        </tr>
      `
    )
    .join("");
}

function renderLeaderboard(payload) {
  const root = document.getElementById("leaderboard-body");
  const updated = document.getElementById("leaderboard-updated");
  root.innerHTML = payload.entries
    .map(
      (entry) => `
        <tr>
          <td>${entry.id}</td>
          <td>${entry.task}</td>
          <td>${entry.metric}</td>
          <td>${entry.score}</td>
          <td>${entry.split}</td>
          <td>${entry.status}</td>
          <td>${entry.notes}</td>
        </tr>
      `
    )
    .join("");
  updated.textContent = `Last updated: ${payload.updated}. Entries are intentionally anonymized.`;
}

async function bootstrap() {
  try {
    const [siteData, leaderboardData] = await Promise.all([
      loadJson("data/site-data.json"),
      loadJson("data/leaderboard.json"),
    ]);
    renderStats(siteData.stats);
    renderModalities(siteData.modalities);
    renderSplits(siteData.splits);
    renderLeaderboard(leaderboardData);
  } catch (error) {
    console.error(error);
  }
}

bootstrap();