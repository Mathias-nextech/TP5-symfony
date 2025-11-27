const API_URL = 'https://localhost:8000/api';

class ApiService {
  async request(endpoint, options = {}) {
    const url = `${API_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/ld+json',
        'Accept': 'application/ld+json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);

      console.log(response);
      
      if (!response.ok) {
        console.log("not ok")
        const error = await response.json();
        throw new Error(error['description'] || 'Une erreur est survenue');
      }

      const contentType = response.headers.get("content-type");
      const contentLength = response.headers.get("content-length");
      
      // Si pas de contenu (DELETE retourne 204 No Content)
      if (response.status === 204 || contentLength === "0") {
        return null;
      }

      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Récupérer toutes les todos
  async getTodos() {
    return this.request('/todos');
  }

  // Créer une todo
  async createTodo(todo) {
    return this.request('/todos', {
      method: 'POST',
      body: JSON.stringify(todo),
    });
  }

  // Mettre à jour une todo
  async updateTodo(id, todo) {
    return this.request(`/todos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(todo),
    });
  }

  // Basculer le statut d'une todo
  async toggleTodo(id, completed) {
    return this.request(`/todos/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/merge-patch+json',
      },
      body: JSON.stringify({ completed }),
    });
  }

  // Supprimer une todo
  async deleteTodo(id) {
    return this.request(`/todos/${id}`, {
      method: 'DELETE',
    });
  }
}

export default new ApiService();
