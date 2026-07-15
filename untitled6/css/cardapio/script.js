// Banco de Dados de receitas com o passo a passo adicionado
const recipes = [
  {
    id: 1,
    name: "Hambúrguer Artesanal",
    description: "Delicioso hambúrguer bovino grelhado de 180g, queijo cheddar derretido e molho especial.",
    calories: 650,
    categories: ["salgado", "carnes"],
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80",
    ingredients: [
      "180g de carne moída (blend de fraldinha ou costela)",
      "1 pão de hambúrguer (brioche ou australiano)",
      "1 fatia de queijo cheddar",
      "1 colher de sopa de manteiga",
      "Sal e pimenta-do-reino a gosto",
      "Molho especial a gosto"
    ],
    instructions: [
      "Modele a carne moída em formato de hambúrguer (180g) e tempere ambos os lados com sal e pimenta-do-reino a gosto.",
      "Aqueça uma frigideira ou grelha em fogo alto com um fio de óleo.",
      "Grelhe o hambúrguer por cerca de 3 a 4 minutos de cada lado para um ponto suculento.",
      "Coloque a fatia de queijo cheddar por cima do hambúrguer no último minuto e abfefe com uma tampa para derreter.",
      "Toste as bandas do pão de hambúrguer na manteiga.",
      "Monte o hambúrguer passando o seu molho especial no pão, colocando a carne com o queijo derretido e feche."
    ]
  },
  {
    id: 2,
    name: "Salada de Grão de Bico",
    description: "Mix refrescante de grão-de-bico, tomate cereja, pepino, cebola roxa e azeite extravirgem.",
    calories: 280,
    categories: ["vegetariano", "vegano", "salgado"],
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=500&q=80",
    ingredients: [
      "180g de carne moída (blend de fraldinha ou costela)",
      "1 pão de hambúrguer (brioche ou australiano)",
      "1 fatia de queijo cheddar",
      "1 colher de sopa de manteiga",
      "Sal e pimenta-do-reino a gosto",
      "Molho especial a gosto"
    ],
    instructions: [
      "Escorra e lave bem o grão-de-bico cozido.",
      "Pique o tomate cereja ao meio, o pepino em cubos pequenos e a cebola roxa em fatias finas.",
      "Numa tigela grande, misture o grão-de-bico com os vegetais picados.",
      "Tempere com azeite de oliva extravirgem, suco de limão espremido na hora, sal e pimenta-do-reino.",
      "Adicione salsa ou coentros picados por cima antes de servir refrescante."
    ]
  },
  {
    id: 3,
    name: "Petit Gâteau",
    description: "Bolinho quente de chocolate com casca firme e recheio cremoso, acompanhado de sorvete.",
    calories: 450,
    categories: ["doce", "vegetariano"],
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=80",
    ingredients: [
      "180g de carne moída (blend de fraldinha ou costela)",
      "1 pão de hambúrguer (brioche ou australiano)",
      "1 fatia de queijo cheddar",
      "1 colher de sopa de manteiga",
      "Sal e pimenta-do-reino a gosto",
      "Molho especial a gosto"
    ],
    instructions: [
      "Derreta o chocolate meio amargo junto com a manteiga em banho-maria ou no micro-ondas.",
      "Bata as gemas, os ovos inteiros e o açúcar com um batedor até obter uma mistura clara.",
      "Incorpore o chocolate derretido na mistura de ovos.",
      "Peneire a farinha de trigo sobre a massa e misture delicadamente até ficar homogéneo.",
      "Unte forminhas individuais com manteiga e chocolate em pó, e distribua a massa.",
      "Asse em forno pré-aquecido a 200°C por exatamente 5 a 8 minutos (as laterais devem estar assadas e o meio mole).",
      "Desenforme ainda quente diretamente no prato e sirva com uma bola de sorvete de baunilha."
    ]
  },
  {
    id: 4,
    name: "Strogonoff de Cogumelos",
    description: "Estrogonofe cremoso de cogumelos Paris e Shimeji feito com creme de aveia culinário.",
    calories: 380,
    categories: ["vegano", "vegetariano", "salgado"],
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=80",
    ingredients: [
      "180g de carne moída (blend de fraldinha ou costela)",
      "1 pão de hambúrguer (brioche ou australiano)",
      "1 fatia de queijo cheddar",
      "1 colher de sopa de manteiga",
      "Sal e pimenta-do-reino a gosto",
      "Molho especial a gosto"
    ],
    instructions: [
      "Limpe os cogumelos com um pano húmido e corte-os em lâminas.",
      "Refogue a cebola e o alho picados no azeite até dourarem.",
      "Adicione os cogumelos na panela e deixe dourar bem até que soltem a água e comecem a grelhar.",
      "Adicione o extrato de tomate, a mostarda e mexa bem.",
      "Despeje o creme de aveia culinário (ou outro creme vegetal de sua preferência) e misture em fogo brando.",
      "Ajuste o sal e finalize com batata palha para acompanhar."
    ]
  },
  {
    id: 5,
    name: "Costela ao Molho Barbecue",
    description: "Costela de porco assada lentamente no forno até soltar do osso, regada com molho barbecue.",
    calories: 850,
    categories: ["salgado", "carnes"],
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=500&q=80",
    ingredients: [
      "180g de carne moída (blend de fraldinha ou costela)",
      "1 pão de hambúrguer (brioche ou australiano)",
      "1 fatia de queijo cheddar",
      "1 colher de sopa de manteiga",
      "Sal e pimenta-do-reino a gosto",
      "Molho especial a gosto"
    ],
    instructions: [
      "Retire a membrana fina da parte de trás da costela de porco.",
      "Tempere generosamente a costela com uma mistura de sal, alho em pó, cebola em pó e páprica defumada (dry rub).",
      "Embrulhe bem a costela em duas camadas de papel alumínio.",
      "Asse em forno pré-aquecido a 160°C por cerca de 2h30 a 3 horas, até a carne estar extremamente macia.",
      "Abra o papel alumínio com cuidado, pincele uma camada generosa de molho barbecue por toda a carne.",
      "Leve de volta ao forno (destapada) a 200°C ou no modo grill por 10 a 15 minutos até caramelizar."
    ]
  },
  {
    id: 6,
    name: "Mousse de Maracujá Vegano",
    description: "Sobremesa leve feita com leite de coco condensado caseiro e suco concentrado de maracujá.",
    calories: 180,
    categories: ["doce", "vegano", "vegetariano"],
    image: "https://images.unsplash.com/photo-1511018556340-d16986a1c194?auto=format&fit=crop&w=500&q=80",
    ingredients: [
      "180g de carne moída (blend de fraldinha ou costela)",
      "1 pão de hambúrguer (brioche ou australiano)",
      "1 fatia de queijo cheddar",
      "1 colher de sopa de manteiga",
      "Sal e pimenta-do-reino a gosto",
      "Molho especial a gosto"
    ],
    instructions: [
      "No liquidificador, adicione o leite de coco condensado e o suco de maracujá concentrado.",
      "Bata tudo em velocidade máxima por cerca de 3 a 5 minutos até obter uma consistência bem cremosa.",
      "Distribua o mousse em tacinhas individuais.",
      "Leve ao frigorífico (geladeira) por pelo menos 3 horas para firmar.",
      "Antes de servir, decore o topo de cada taça com sementes de maracujá fresco para dar textura."
    ]
  }
];

// Elementos do DOM
const recipeGrid = document.getElementById("recipe-grid");
const searchInput = document.getElementById("search-input");
const calorieRange = document.getElementById("calorie-range");
const calorieVal = document.getElementById("calorie-val");
const categoryButtons = document.querySelectorAll(".category-btn");

// Estado do Filtro Ativo
let currentCategory = "todos";

// Função para Renderizar os Cards
function renderRecipes(filteredList) {
  recipeGrid.innerHTML = "";

  if (filteredList.length === 0) {
    recipeGrid.innerHTML = `
            <div class="no-results">
                <i class="fa-solid fa-face-frown"></i>
                <p>Nenhuma receita encontrada para os filtros aplicados.</p>
            </div>
        `;
    return;
  }

  filteredList.forEach(recipe => {
    const card = document.createElement("div");
    card.className = "recipe-card";

    // Gera as tags dinâmicas
    const tagsHTML = recipe.categories
      .map(cat => `<span class="tag tag-${cat}">${cat}</span>`)
      .join("");

    // ATUALIZADO: A imagem agora aponta para "receita.html?id=ID_DA_RECEITA" abrindo numa nova aba
    card.innerHTML = `
            <a href="receita.html?id=${recipe.id}" target="_blank" rel="noopener noreferrer">
                <img class="recipe-img" src="${recipe.image}" alt="${recipe.name}" style="cursor: pointer;">
            </a>
            <div class="recipe-info">
                <div class="recipe-tags">
                    ${tagsHTML}
                </div>
                <h2 class="recipe-title">${recipe.name}</h2>
                <p class="recipe-desc">${recipe.description}</p>
                <div class="recipe-footer">
                    <span class="recipe-calories">
                        <i class="fa-solid fa-fire"></i> ${recipe.calories} kcal
                    </span>
                </div>
            </div>
        `;
    recipeGrid.appendChild(card);
  });
}

// Função Central de Filtro (Reúne Texto, Categoria e Calorias)
function applyFilters() {
  const searchTerm = searchInput.value.toLowerCase().trim();
  const maxCalories = parseInt(calorieRange.value, 10);

  const filtered = recipes.filter(recipe => {
    const matchesSearch = recipe.name.toLowerCase().includes(searchTerm) ||
      recipe.description.toLowerCase().includes(searchTerm);

    const matchesCategory = currentCategory === "todos" || recipe.categories.includes(currentCategory);

    const matchesCalories = recipe.calories <= maxCalories;

    return matchesSearch && matchesCategory && matchesCalories;
  });

  renderRecipes(filtered);
}

// Eventos do Usuário
searchInput.addEventListener("input", applyFilters);

calorieRange.addEventListener("input", (e) => {
  const val = e.target.value;
  calorieVal.textContent = `${val} kcal`;
  applyFilters();
});

categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    categoryButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    currentCategory = button.getAttribute("data-category");
    applyFilters();
  });
});

// Inicialização do Cardápio ao carregar
renderRecipes(recipes);
