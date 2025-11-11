document.addEventListener('DOMContentLoaded', () => {

    const searchForm = document.getElementById('search-form');
    const searchInput = document.getElementById('search-input');
    const resultsContainer = document.getElementById('results-container');
    const sandwichMenu = document.getElementById('sandwich-menu');
    const navDrawer = document.getElementById('nav-drawer');

    sandwichMenu.addEventListener('click', () => {
        navDrawer.classList.toggle('open');
    });

    function displayResults(results) {
        resultsContainer.innerHTML = '';

        if (results.length === 0) {
            resultsContainer.innerHTML = '<div class="result-item">Nenhum prestador encontrado para sua busca.</div>';
            return;
        }

        results.forEach(provider => {
            const resultItemHTML = `
                <div class="result-item">
                    <h3><a href="${provider.url}">${provider.name}</a></h3>
                    <p class="location">${provider.location}</p>
                    <p class="description">${provider.description}</p>
                </div>
            `;
            resultsContainer.innerHTML += resultItemHTML;
        });
    }

    async function initializeApp() {
        try {
            const response = await fetch('data.json');
            if (!response.ok) {
                throw new Error(`Erro na rede: ${response.statusText}`);
            }
            const serviceProviders = await response.json();

            searchForm.addEventListener('submit', (event) => {
                event.preventDefault();
                const query = searchInput.value.trim().toLowerCase();

                const filteredProviders = serviceProviders.filter(provider => {
                    const fullText = `${provider.name} ${provider.category} ${provider.description} ${provider.location}`.toLowerCase();
                    return fullText.includes(query);
                });

                displayResults(filteredProviders);
            });

        } catch (error) {
            console.error("Falha ao carregar os dados dos prestadores:", error);
            resultsContainer.innerHTML = '<div class="result-item">Erro ao carregar os dados. Tente novamente mais tarde.</div>';
        }
    }

    initializeApp();
});