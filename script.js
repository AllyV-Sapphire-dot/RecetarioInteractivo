// 1. Arreglo global con las recetas iniciales (Estructura de Objeto exacta a las pautas)
let recipes = [
    {
        nombre: "Pizza Margarita",
        ingredientes: ["harina", "tomate", "queso mozzarella"],
        pasos: ["Mezclar ingredientes", "Hornear"],
        categoria: "Plato fuerte",
        imagen: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=500"
    },
    {
        nombre: "Strawberry Milkshake",
        ingredientes: ["fresas frescas", "leche entera", "helado de vainilla"],
        pasos: ["Lavar bien las fresas", "Licuar todos los ingredientes", "Servir en vasos altos"],
        categoria: "Bebida",
        imagen: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=500"
    }
];

// Captura de elementos del DOM indispensables
const recipeForm = document.getElementById('recipeForm');
const recipesContainer = document.getElementById('recipesContainer');
const searchInput = document.getElementById('searchInput');

/**
 * Función: Mostrar las recetas en el DOM
 * Recibe un arreglo de recetas y las plasma dinámicamente con la estructura responsiva y de tarjetas.
 */
function displayRecipes(recipesToRender) {
    // Vaciar el contenedor para evitar duplicados
    recipesContainer.innerHTML = '';

    // Manejar el caso si no hay recetas encontradas en la búsqueda
    if (recipesToRender.length === 0) {
        recipesContainer.innerHTML = `
            <div class="col-12 text-center text-muted my-5">
                <p>🌸 No se encontraron recetas mágicas con esos términos.</p>
            </div>
        `;
        return;
    }

    // Recorrer el arreglo usando bucles/métodos limpios
    recipesToRender.forEach((recipe, index) => {
        
        // Crear las listas usando métodos de mapeo y unión seguros
        const ingredientsHTML = recipe.ingredientes.map(ing => `<li>${ing.trim()}</li>`).join('');
        const stepsHTML = recipe.pasos.map(step => `<li>${step.trim()}</li>`).join('');

        // Crear la estructura de la tarjeta (diseñada como en tu muestra)
        const cardStructure = `
            <div class="col">
                <div class="card h-100 recipe-card border-0 position-relative">
                    <span class="badge category-badge position-absolute top-0 end-0 m-3">${recipe.categoria}</span>
                    
                    <img src="${recipe.imagen}" class="card-img-top recipe-card-img" alt="${recipe.nombre}" onerror="this.src='https://via.placeholder.com/400x250?text=Receta+Mágica'">
                    
                    <div class="card-body d-flex flex-column">
                        <h4 class="card-title h5 recipe-title">${recipe.nombre}</h4>
                        
                        <h5 class="section-subtitle">Ingredientes:</h5>
                        <ul class="ingredients-list small text-secondary">${ingredientsHTML}</ul>
                        
                        <h5 class="section-subtitle">Pasos:</h5>
                        <ol class="steps-list small text-secondary mb-4">${stepsHTML}</ol>
                        
                        <div class="mt-auto pt-2 border-top border-light d-flex justify-content-end">
                            <button class="btn btn-delete-recipe" onclick="deleteRecipe(${index})">
                                🗑️ Eliminar receta
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Inyectar la tarjeta de forma dinámica en el DOM
        recipesContainer.innerHTML += cardStructure;
    });
}

/**
 * Función: Validar los datos del formulario y agregar la receta al arreglo
 */
function addRecipe(event) {
    event.preventDefault(); // Detener el envío clásico del formulario

    // Obtener y sanitizar los valores ingresados
    const nameValue = document.getElementById('name').value.trim();
    const ingredientsValue = document.getElementById('ingredients').value.trim();
    const stepsValue = document.getElementById('steps').value.trim();
    const categoryValue = document.getElementById('category').value;
    const imageValue = document.getElementById('image').value.trim();

    // Validación obligatoria: verificar campos vacíos e imagen con URL básica
    if (!nameValue || !ingredientsValue || !stepsValue || !categoryValue || !imageValue) {
        alert("¡Ops! Por favor rellena todos los campos mágicos del formulario.");
        return;
    }

    // Convertir las cadenas de texto separadas por comas en Arreglos de Strings verdaderos
    const processedIngredients = ingredientsValue.split(',').map(i => i.trim()).filter(i => i !== "");
    const processedSteps = stepsValue.split(',').map(s => s.trim()).filter(s => s !== "");

    // Construcción del nuevo objeto de receta según la estructura requerida
    const newlyCreatedRecipe = {
        nombre: nameValue,
        ingredientes: processedIngredients,
        pasos: processedSteps,
        categoria: categoryValue,
        imagen: imageValue
    };

    // Empujar el nuevo objeto al arreglo global
    recipes.push(newlyCreatedRecipe);

    // Actualizar interacciones del DOM en tiempo real
    displayRecipes(recipes);

    // Limpiar el formulario
    recipeForm.reset();
}

/**
 * Función: Buscar recetas por nombre o categoría usando condicionales
 */
function searchRecipe() {
    const filterQuery = searchInput.value.toLowerCase().trim();

    // Filtrar usando condicionales lógicos
    const filteredResults = recipes.filter(recipe => {
        const matchesName = recipe.nombre.toLowerCase().includes(filterQuery);
        const matchesCategory = recipe.categoria.toLowerCase().includes(filterQuery);
        return matchesName || matchesCategory;
    });

    // Actualizar el DOM dinámicamente con los resultados filtrados
    displayRecipes(filteredResults);
}

/**
 * Función: Eliminar una receta del arreglo y actualizar el DOM
 */
function deleteRecipe(indexToDelete) {
    // Eliminar del arreglo usando su índice único de control
    recipes.splice(indexToDelete, 1);

    // Sincronizar el DOM inmediatamente llamando a la función de búsqueda activa
    searchRecipe();
}

// --- ESTRUCTURAS DE CONTROL DE EVENTOS (LISTENERS) ---

// Registrar evento de envío en el formulario
recipeForm.addEventListener('submit', addRecipe);

// Registrar evento de tipeo en la barra de búsqueda en tiempo real
searchInput.addEventListener('input', searchRecipe);

// Evento inicial al cargar la página por completo
document.addEventListener('DOMContentLoaded', () => {
    displayRecipes(recipes);
});