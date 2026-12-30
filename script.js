const repositoryList = document.querySelector("#repositories");
const status = document.querySelector("#status");

function renderRepositories(repositories) {
  repositoryList.replaceChildren();

  if (repositories.length === 0) {
    status.textContent = "No starred repositories to display.";
    return;
  }

  for (const repository of repositories) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    const description = document.createElement("p");
    const date = document.createElement("time");

    link.href = repository.url;
    link.textContent = repository.name;
    description.textContent = repository.description;
    date.dateTime = repository.starredAt;
    date.textContent = `Starred on ${new Date(`${repository.starredAt}T00:00:00`).toLocaleDateString()}`;

    item.append(link, description, date);
    repositoryList.append(item);
  }

  status.textContent = "";
}

async function loadRepositories() {
  try {
    const response = await fetch("events.json");
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const repositories = await response.json();
    renderRepositories(repositories);
  } catch (error) {
    console.error("Could not load starred repositories:", error);
    status.textContent = "Could not load starred repositories. Please try again later.";
  }
}

loadRepositories();
