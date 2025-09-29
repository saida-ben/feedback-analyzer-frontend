import { useState, useEffect, useCallback } from 'react';

// Configuration de l'API
const API_BASE_URL = 'http://localhost:8080/spring-boot/api/dashboard';

// Service API
const dashboardAPI = {
  async getGeneralStats() {
    const response = await fetch(`${API_BASE_URL}/general-stats`);
    if (!response.ok) {
      throw new Error(`Erreur ${response.status}: ${response.statusText}`);
    }
    return response.json();
  },

  async getRecentFeedbacks(limit = 10) {
    const response = await fetch(`${API_BASE_URL}/recent-feedbacks?limit=${limit}`);
    if (!response.ok) {
      throw new Error(`Erreur ${response.status}: ${response.statusText}`);
    }
    return response.json();
  },

  async getSkillsAnalysis() {
    const response = await fetch(`${API_BASE_URL}/skills-analysis`);
    if (!response.ok) {
      throw new Error(`Erreur ${response.status}: ${response.statusText}`);
    }
    return response.json();
  },

  async getTrainingRecommendations() {
    const response = await fetch(`${API_BASE_URL}/training-recommendations`);
    if (!response.ok) {
      throw new Error(`Erreur ${response.status}: ${response.statusText}`);
    }
    return response.json();
  },

  async getTrends(months = 6) {
    const response = await fetch(`${API_BASE_URL}/trends?months=${months}`);
    if (!response.ok) {
      throw new Error(`Erreur ${response.status}: ${response.statusText}`);
    }
    return response.json();
  },

  async getFeedbackTypesStats() {
    const response = await fetch(`${API_BASE_URL}/feedback-types-stats`);
    if (!response.ok) {
      throw new Error(`Erreur ${response.status}: ${response.statusText}`);
    }
    return response.json();
  }
};

export const useFeedbackDashboard = () => {
  // États pour les données
  const [data, setData] = useState({
    generalStats: null,
    recentFeedbacks: [],
    skillsAnalysis: null,
    trainingRecommendations: [],
    trends: null,
    feedbackTypesStats: null
  });

  // États de chargement
  const [loading, setLoading] = useState({
    generalStats: false,
    recentFeedbacks: false,
    skillsAnalysis: false,
    trainingRecommendations: false,
    trends: false,
    feedbackTypesStats: false
  });

  // États d'erreur
  const [errors, setErrors] = useState({
    generalStats: null,
    recentFeedbacks: null,
    skillsAnalysis: null,
    trainingRecommendations: null,
    trends: null,
    feedbackTypesStats: null
  });

  const [lastUpdated, setLastUpdated] = useState(null);

  // Fonction générique pour gérer les appels API
  const handleAPICall = useCallback(async (apiCall, dataKey) => {
    setLoading(prev => ({ ...prev, [dataKey]: true }));
    setErrors(prev => ({ ...prev, [dataKey]: null }));

    try {
      const result = await apiCall();
      setData(prev => ({ ...prev, [dataKey]: result }));
      setLastUpdated(new Date());
      return result;
    } catch (error) {
      console.error(`Erreur lors du chargement de ${dataKey}:`, error);
      setErrors(prev => ({ ...prev, [dataKey]: error.message }));
      return null;
    } finally {
      setLoading(prev => ({ ...prev, [dataKey]: false }));
    }
  }, []);

  // Fonctions spécifiques pour chaque endpoint
  const loadGeneralStats = useCallback(() => {
    return handleAPICall(() => dashboardAPI.getGeneralStats(), 'generalStats');
  }, [handleAPICall]);

  const loadRecentFeedbacks = useCallback((limit = 10) => {
    return handleAPICall(() => dashboardAPI.getRecentFeedbacks(limit), 'recentFeedbacks');
  }, [handleAPICall]);

  const loadSkillsAnalysis = useCallback(() => {
    return handleAPICall(() => dashboardAPI.getSkillsAnalysis(), 'skillsAnalysis');
  }, [handleAPICall]);

  const loadTrainingRecommendations = useCallback(() => {
    return handleAPICall(() => dashboardAPI.getTrainingRecommendations(), 'trainingRecommendations');
  }, [handleAPICall]);

  const loadTrends = useCallback((months = 6) => {
    return handleAPICall(() => dashboardAPI.getTrends(months), 'trends');
  }, [handleAPICall]);

  const loadFeedbackTypesStats = useCallback(() => {
    return handleAPICall(() => dashboardAPI.getFeedbackTypesStats(), 'feedbackTypesStats');
  }, [handleAPICall]);

  // Fonction pour rafraîchir toutes les données
  const refreshAll = useCallback(async () => {
    await Promise.all([
      loadGeneralStats(),
      loadRecentFeedbacks(),
      loadSkillsAnalysis(),
      loadTrainingRecommendations(),
      loadTrends(),
      loadFeedbackTypesStats()
    ]);
  }, [
    loadGeneralStats,
    loadRecentFeedbacks,
    loadSkillsAnalysis,
    loadTrainingRecommendations,
    loadTrends,
    loadFeedbackTypesStats
  ]);

  // Chargement initial des données
  useEffect(() => {
    refreshAll();
  }, [refreshAll]);

  // Calcul des métriques pour l'affichage
  const metricsData = [
    {
      icon: 'FiUsers',
      amount: data.generalStats?.totalEmployees || 0,
      percentage: '+12%',
      title: 'Employés Total',
      iconColor: '#03C9D7',
      iconBg: '#E5FAFB',
      pcColor: 'green-600',
    },
    {
      icon: 'FiMessageCircle',
      amount: data.generalStats?.totalFeedbacks || 0,
      percentage: '+8%',
      title: 'Feedbacks Total',
      iconColor: '#FF5722',
      iconBg: '#FFF2F0',
      pcColor: 'green-600',
    },
    {
      icon: 'FiTrendingUp',
      amount: data.generalStats?.feedbacksThisMonth || 0,
      percentage: '+15%',
      title: 'Ce Mois',
      iconColor: '#FF9800',
      iconBg: '#FFF8E1',
      pcColor: 'green-600',
    },
    {
      icon: 'FiBookOpen',
      amount: data.generalStats?.totalSkills || 0,
      percentage: '+5%',
      title: 'Compétences',
      iconColor: '#4CAF50',
      iconBg: '#E8F5E8',
      pcColor: 'green-600',
    },
  ];

  // Transformation des données pour les graphiques
  const chartData = {
    feedbackTypes: [
      {
        name: 'Pair à Pair',
        value: data.feedbackTypesStats?.peerToPeer || 0,
        color: '#03C9D7'
      },
      {
        name: 'Manager → Employé',
        value: data.feedbackTypesStats?.managerToEmployee || 0,
        color: '#FF5722'
      },
      {
        name: 'Auto-évaluation',
        value: data.feedbackTypesStats?.selfFeedback || 0,
        color: '#FF9800'
      },
      {
        name: 'Client',
        value: data.feedbackTypesStats?.customerFeedback || 0,
        color: '#4CAF50'
      }
    ],
    skills: {
      topSkills: data.skillsAnalysis?.topSkills || [],
      improvementNeeded: data.skillsAnalysis?.improvementNeeded || []
    }
  };

  // Vérification si au moins une donnée est en cours de chargement
  const isLoading = Object.values(loading).some(Boolean);

  // Actions disponibles
  const actions = {
    refreshAll,
    loadGeneralStats,
    loadRecentFeedbacks,
    loadSkillsAnalysis,
    loadTrainingRecommendations,
    loadTrends,
    loadFeedbackTypesStats
  };

  return {
    data,
    loading,
    errors,
    isLoading,
    lastUpdated,
    metricsData,
    chartData,
    actions
  };
};