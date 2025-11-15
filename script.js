// Inicializar dados se não existirem
function initializeData() {
    if (!localStorage.getItem('products')) {
        const sampleData = [
            {
                id: 1,
                product: "Notebook Dell Inspiron",
                serial: "DL123456789",
                problem: "Tela não liga",
                client: "João Silva",
                saleDate: "2023-05-15"
            },
            {
                id: 2,
                product: "Mouse Logitech",
                serial: "LG987654321",
                problem: "Botão direito não funciona",
                client: "Maria Santos",
                saleDate: "2023-06-20"
            },
            {
                id: 3,
                product: "Teclado Mecânico",
                serial: "MK555444333",
                problem: "Tecla espaço travada",
                client: "Carlos Oliveira",
                saleDate: "2023-07-10"
            }
        ];
        localStorage.setItem('products', JSON.stringify(sampleData));
    }
}

// Obter todos os produtos
function getProducts() {
    return JSON.parse(localStorage.getItem('products')) || [];
}

// Salvar produtos
function saveProducts(products) {
    localStorage.setItem('products', JSON.stringify(products));
}

// Gerar ID único
function generateId() {
    return Date.now();
}

// Mostrar notificação
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification ${type}`;
    notification.style.display = 'block';
    
    setTimeout(() => {
        notification.style.display = 'none';
    }, 3000);
}

// Renderizar tabela de produtos
function renderProducts(products = null) {
    const productsToRender = products || getProducts();
    const resultsBody = document.getElementById('results-body');
    const noResults = document.getElementById('no-results');
    
    resultsBody.innerHTML = '';
    
    if (productsToRender.length === 0) {
        noResults.style.display = 'block';
        return;
    }
    
    noResults.style.display = 'none';
    
    productsToRender.forEach(product => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${product.product}</td>
            <td>${product.serial}</td>
            <td>${product.problem}</td>
            <td>${product.client}</td>
            <td>${formatDate(product.saleDate)}</td>
            <td class="actions">
                <button class="btn-danger" onclick="deleteProduct(${product.id})">Excluir</button>
            </td>
        `;
        
        resultsBody.appendChild(row);
    });
}

// Formatar data para exibição
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR');
}

// Adicionar produto
function addProduct(productData) {
    const products = getProducts();
    const newProduct = {
        id: generateId(),
        ...productData
    };
    
    products.push(newProduct);
    saveProducts(products);
    renderProducts();
    showNotification('Produto cadastrado com sucesso!');
}

// Excluir produto
function deleteProduct(id) {
    if (confirm('Tem certeza que deseja excluir este produto?')) {
        const products = getProducts();
        const filteredProducts = products.filter(product => product.id !== id);
        saveProducts(filteredProducts);
        renderProducts();
        showNotification('Produto excluído com sucesso!');
    }
}

// Buscar produtos
function searchProducts() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const searchField = document.getElementById('search-field').value;
    const products = getProducts();
    
    if (!searchTerm) {
        renderProducts();
        return;
    }
    
    const filteredProducts = products.filter(product => {
        if (searchField === 'all') {
            return (
                product.product.toLowerCase().includes(searchTerm) ||
                product.serial.toLowerCase().includes(searchTerm) ||
                product.problem.toLowerCase().includes(searchTerm) ||
                product.client.toLowerCase().includes(searchTerm)
            );
        } else {
            return product[searchField].toLowerCase().includes(searchTerm);
        }
    });
    
    renderProducts(filteredProducts);
}

// Limpar busca
function clearSearch() {
    document.getElementById('search-input').value = '';
    renderProducts();
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    initializeData();
    renderProducts();
    
    // Form submission
    document.getElementById('product-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const productData = {
            product: formData.get('product'),
            serial: formData.get('serial'),
            problem: formData.get('problem'),
            client: formData.get('client'),
            saleDate: formData.get('sale-date')
        };
        
        addProduct(productData);
        this.reset();
    });
    
    // Search
    document.getElementById('search-btn').addEventListener('click', searchProducts);
    document.getElementById('search-input').addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            searchProducts();
        }
    });
    
    // Clear search
    document.getElementById('clear-search').addEventListener('click', clearSearch);
});