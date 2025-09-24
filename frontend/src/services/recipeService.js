import apiService from './apiService';

const recipeService = {
  /**
   * @returns {Promise<import('./types').Recipe[]>}
   */
  async getAll() {
    return apiService.get('/recipes');
  },

  /**
   * @param {string} id
   * @returns {Promise<import('./types').Recipe>}
   */
  async getById(id) {
    return apiService.get(`/recipes/${id}`);
  },

  /**
   * @param {FormData} formData
   * @returns {Promise<import('./types').Recipe>}
   */
  async create(formData) {
    return apiService.post('/recipes', formData);
  },

  /**
   * @param {string} id
   * @param {FormData} formData
   * @returns {Promise<import('./types').Recipe>}
   */
  async update(id, formData) {
    return apiService.put(`/recipes/${id}`, formData);
  },

  /**
   * @param {string} id
   * @returns {Promise<void>}
   */
  async delete(id) {
    return apiService.delete(`/recipes/${id}`);
  },
};

export default recipeService;
