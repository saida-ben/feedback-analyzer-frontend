// src/services/dashboardService.js
const API_BASE = 'http://localhost:8080/spring-boot/api/dashboard';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  };
};

const dashboardService = {
  // Statistiques générales
  getGeneralStats: async () => {
    try {
      const response = await fetch(`${API_BASE}/general-stats`, {
        headers: getAuthHeaders()
      });
      if (!response.ok) throw new Error('Erreur lors du chargement des statistiques');
      return await response.json();
    } catch (error) {
      console.error('Erreur dashboardService.getGeneralStats:', error);
      // Retourner des données par défaut en cas d'erreur
      return {
        totalEmployees: 0,
        totalFeedbacks: 0,
        totalSkills: 0,
        totalTrainings: 0,
        averageRating: 0.0,
        feedbacksThisMonth: 0,
        activeUsers: 0,
        peerFeedbacks: 0,
        managerFeedbacks: 0,
        selfFeedbacks: 0,
        customerFeedbacks: 0,
        error: error.message
      };
    }
  },

  // Feedbacks récents
  getRecentFeedbacks: async (limit = 10) => {
    try {
      const response = await fetch(`${API_BASE}/recent-feedbacks?limit=${limit}`, {
        headers: getAuthHeaders()
      });
      if (!response.ok) throw new Error('Erreur lors du chargement des feedbacks récents');
      return await response.json();
    } catch (error) {
      console.error('Erreur dashboardService.getRecentFeedbacks:', error);
      return [];
    }
  },

  // Analyse des compétences
  getSkillsAnalysis: async () => {
    try {
      const response = await fetch(`${API_BASE}/skills-analysis`, {
        headers: getAuthHeaders()
      });
      if (!response.ok) throw new Error('Erreur lors du chargement de l\'analyse des compétences');
      return await response.json();
    } catch (error) {
      console.error('Erreur dashboardService.getSkillsAnalysis:', error);
      return {
        totalSkills: 0,
        topSkills: [],
        improvementNeeded: [],
        error: error.message
      };
    }
  },

  // Recommandations de formation
  getTrainingRecommendations: async () => {
    try {
      const response = await fetch(`${API_BASE}/training-recommendations`, {
        headers: getAuthHeaders()
      });
      if (!response.ok) throw new Error('Erreur lors du chargement des formations');
      return await response.json();
    } catch (error) {
      console.error('Erreur dashboardService.getTrainingRecommendations:', error);
      return [];
    }
  },

  // Statistiques par type de feedback
  getFeedbackTypesStats: async () => {
    try {
      const response = await fetch(`${API_BASE}/feedback-types-stats`, {
        headers: getAuthHeaders()
      });
      if (!response.ok) throw new Error('Erreur lors du chargement des stats par type');
      return await response.json();
    } catch (error) {
      console.error('Erreur dashboardService.getFeedbackTypesStats:', error);
      return {
        peerToPeer: 0,
        managerToEmployee: 0,
        selfFeedback: 0,
        customerFeedback: 0,
        total: 0,
        error: error.message
      };
    }
  },

  // Tendances temporelles
  getTrends: async (months = 6) => {
    try {
      const response = await fetch(`${API_BASE}/trends?months=${months}`, {
        headers: getAuthHeaders()
      });
      if (!response.ok) throw new Error('Erreur lors du chargement des tendances');
      return await response.json();
    } catch (error) {
      console.error('Erreur dashboardService.getTrends:', error);
      return {
        feedbackTrends: [],
        ratingTrends: [],
        error: error.message
      };
    }
  }
};
