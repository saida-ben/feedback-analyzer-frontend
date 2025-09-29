import React from 'react';
import { FiUsers, FiMessageCircle, FiTrendingUp, FiBookOpen, FiRefreshCw } from 'react-icons/fi';
import { GoDot } from 'react-icons/go';
import { IoIosMore } from 'react-icons/io';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';

import { Stacked, Pie, Button, LineChart, SparkLine } from '../components';
import { dropdownData, SparklineAreaData } from '../data/dummy';
import { useStateContext } from '../contexts/ContextProvider';
import { useFeedbackDashboard } from './hooks/useFeedbackDashboard';

// Composant de dropdown
const DropDown = ({ currentMode }) => (
  <div className="w-28 border-1 border-color px-2 py-1 rounded-md">
    <DropDownListComponent 
      id="time" 
      fields={{ text: 'Time', value: 'Id' }} 
      style={{ border: 'none', color: (currentMode === 'Dark') && 'white' }} 
      value="1" 
      dataSource={dropdownData} 
      popupHeight="220px" 
      popupWidth="120px" 
    />
  </div>
);

// Composant de chargement
const LoadingCard = ({ height = "h-44", className = "" }) => (
  <div className={`bg-white dark:bg-secondary-dark-bg ${height} ${className} rounded-xl animate-pulse flex items-center justify-center border border-gray-200`}>
    <div className="flex flex-col items-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-2"></div>
      <div className="text-gray-400 text-sm">Chargement...</div>
    </div>
  </div>
);

// Composant d'erreur
const ErrorCard = ({ error, height = "h-44", onRetry }) => (
  <div className={`bg-red-50 dark:bg-red-900 ${height} rounded-xl border border-red-200 flex items-center justify-center p-4`}>
    <div className="text-center">
      <div className="text-red-600 dark:text-red-300 text-sm mb-2">
        Erreur: {error}
      </div>
      {onRetry && (
        <button 
          onClick={onRetry}
          className="text-xs bg-red-100 hover:bg-red-200 text-red-700 px-3 py-1 rounded transition-colors"
        >
          Réessayer
        </button>
      )}
    </div>
  </div>
);

// Composant d'icône dynamique
const DynamicIcon = ({ iconName, className }) => {
  const icons = {
    'FiUsers': FiUsers,
    'FiMessageCircle': FiMessageCircle,
    'FiTrendingUp': FiTrendingUp,
    'FiBookOpen': FiBookOpen
  };
  
  const IconComponent = icons[iconName] || FiUsers;
  return <IconComponent className={className} />;
};

const Statistiques = () => {
  const { currentColor, currentMode } = useStateContext();
  const { 
    data, 
    loading, 
    errors, 
    isLoading, 
    lastUpdated, 
    metricsData, 
    chartData, 
    actions 
  } = useFeedbackDashboard();

  return (
    <div className="mt-24">

{/* Header avec bouton de rafraîchissement */}
      <div className="flex justify-between items-start mb-6 px-4">
        <div>
<h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
  Tableau de Bord
</h1>
          {lastUpdated && (
            <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2 mt-2">
              <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Dernière mise à jour: {lastUpdated.toLocaleTimeString()}
            </p>
          )}
        </div>
        <button
          onClick={actions.refreshAll}
          disabled={isLoading}
          style={{ 
            backgroundColor: isLoading ? undefined : currentColor,
            opacity: isLoading ? 0.5 : 1
          }}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-all shadow-md hover:shadow-lg ${
            isLoading 
              ? 'bg-gray-300 dark:bg-gray-600 text-gray-500 cursor-not-allowed' 
              : 'text-white hover:scale-105'
          }`}
        >
          <FiRefreshCw className={isLoading ? 'animate-spin' : ''} />
          {isLoading ? 'Chargement...' : 'Actualiser'}
        </button>
      </div>

      {/* Section des métriques principales */}
      <div className="flex flex-wrap lg:flex-nowrap justify-center">
        {/* Carte principale Score Global */}
        <div className="bg-white dark:text-gray-200 dark:bg-secondary-dark-bg h-44 rounded-xl w-full lg:w-80 p-8 pt-9 m-3 bg-hero-pattern bg-no-repeat bg-cover bg-center">
          <div className="flex justify-between items-center">
            <div>
              <p className="font-bold text-gray-400">Score Global d'Équipe</p>
              {loading.generalStats ? (
                <div className="animate-pulse">
                  <div className="h-8 bg-gray-300 rounded w-24 mt-2"></div>
                </div>
              ) : errors.generalStats ? (
                <p className="text-xl text-red-500">Erreur</p>
              ) : (
                <p className="text-2xl">
                  {data.generalStats?.averageRating ? 
                    `${data.generalStats.averageRating.toFixed(1)}/5.0` : '0/5.0'}
                </p>
              )}
            </div>
            <button
              type="button"
              style={{ backgroundColor: currentColor }}
              className="text-2xl opacity-0.9 text-white hover:drop-shadow-xl rounded-full p-4"
            >
              <FiTrendingUp />
            </button>
          </div>
          <div className="mt-6">
            <Button
              color="white"
              bgColor={currentColor}
              text="Rapport Détaillé"
              borderRadius="10px"
            />
          </div>
        </div>

        {/* Métriques dynamiques */}
        <div className="flex m-3 flex-wrap justify-center gap-1 items-center">
          {loading.generalStats ? (
            // Cartes de chargement
            Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="md:w-56 m-1">
                <LoadingCard />
              </div>
            ))
          ) : errors.generalStats ? (
            <div className="md:w-56 m-1">
              <ErrorCard 
                error={errors.generalStats} 
                onRetry={actions.loadGeneralStats} 
              />
            </div>
          ) : (
            metricsData.map((item, index) => (
              <div key={index} className="bg-white h-44 dark:text-gray-200 dark:bg-secondary-dark-bg md:w-56 p-4 pt-9 rounded-2xl border border-gray-100">
                <button
                  type="button"
                  style={{ color: item.iconColor, backgroundColor: item.iconBg }}
                  className="text-2xl opacity-0.9 rounded-full p-4 hover:drop-shadow-xl transition-all"
                >
                  <DynamicIcon iconName={item.icon} />
                </button>
                <p className="mt-3">
                  <span className="text-lg font-semibold">{item.amount}</span>
                  <span className={`text-sm text-${item.pcColor} ml-2 font-medium`}>
                    {item.percentage}
                  </span>
                </p>
                <p className="text-sm text-gray-400 mt-1">{item.title}</p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Section des graphiques principaux */}
      <div className="flex gap-10 flex-wrap justify-center">
        {/* Graphique des tendances */}
        <div className="bg-white dark:text-gray-200 dark:bg-secondary-dark-bg m-3 p-4 rounded-2xl md:w-780">
          <div className="flex justify-between">
            <p className="font-semibold text-xl">Évolution des Feedbacks</p>
            <div className="flex items-center gap-4">
              <p className="flex items-center gap-2 text-gray-600 hover:drop-shadow-xl">
                <span><GoDot /></span>
                <span>Feedbacks Mensuels</span>
              </p>
              <p className="flex items-center gap-2 text-green-400 hover:drop-shadow-xl">
                <span><GoDot /></span>
                <span>Score Moyen</span>
              </p>
            </div>
          </div>
          
          {loading.trends ? (
            <LoadingCard height="h-80" className="mt-4" />
          ) : errors.trends ? (
            <ErrorCard 
              error={errors.trends} 
              height="h-80" 
              onRetry={actions.loadTrends} 
            />
          ) : (
            <div className="mt-10 flex gap-10 flex-wrap justify-center">
              <div className="border-r-1 border-color m-4 pr-10">
                <div>
                  <p>
                    <span className="text-3xl font-semibold">
                      {data.generalStats?.feedbacksThisMonth || '0'}
                    </span>
                    <span className="p-1.5 hover:drop-shadow-xl cursor-pointer rounded-full text-white bg-green-400 ml-3 text-xs">
                      Ce mois
                    </span>
                  </p>
                  <p className="text-gray-500 mt-1">Nouveaux Feedbacks</p>
                </div>
                <div className="mt-8">
                  <p className="text-3xl font-semibold">
                    {data.generalStats?.activeUsers || '0'}
                  </p>
                  <p className="text-gray-500 mt-1">Utilisateurs Actifs</p>
                </div>
                <div className="mt-5">
                  <SparkLine 
                    currentColor={currentColor} 
                    id="trend-sparkline" 
                    type="Line" 
                    height="80px" 
                    width="250px" 
                    data={SparklineAreaData} 
                    color={currentColor} 
                  />
                </div>
                <div className="mt-10">
                  <Button
                    color="white"
                    bgColor={currentColor}
                    text="Voir Détails"
                    borderRadius="10px"
                  />
                </div>
              </div>
              <div>
                <Stacked currentMode={currentMode} width="320px" height="360px" />
              </div>
            </div>
          )}
        </div>

        {/* Graphique en secteurs des types de feedback */}
        <div>
          <div
            className="rounded-2xl md:w-400 p-4 m-3"
            style={{ backgroundColor: currentColor }}
          >
            <div className="flex justify-between items-center">
              <p className="font-semibold text-white text-2xl">Types de Feedback</p>
              <div>
                <p className="text-2xl text-white font-semibold mt-8">
                  {data.feedbackTypesStats?.total || '0'}
                </p>
                <p className="text-gray-200">Total des feedbacks</p>
              </div>
            </div>
            
            {loading.feedbackTypesStats ? (
              <LoadingCard height="h-32" className="mt-4" />
            ) : (
              <div className="mt-4">
                <SparkLine 
                  currentColor={currentColor} 
                  id="types-sparkline" 
                  height="100px" 
                  type="Column" 
                  data={SparklineAreaData} 
                  width="320" 
                  color="rgb(242, 252, 253)" 
                />
              </div>
            )}
          </div>

          <div className="bg-white dark:text-gray-200 dark:bg-secondary-dark-bg rounded-2xl md:w-400 p-8 m-3 flex justify-center items-center gap-10">
            <div>
              <p className="text-2xl font-semibold">
                {data.skillsAnalysis?.topSkills?.length || '0'}
              </p>
              <p className="text-gray-400">Compétences Évaluées</p>
            </div>
            <div className="w-40">
              {loading.skillsAnalysis ? (
                <LoadingCard height="h-32" />
              ) : (
                <Pie 
                  id="skills-pie-chart" 
                  data={chartData.feedbackTypes} 
                  legendVisiblity={false} 
                  height="160px" 
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Section des feedbacks récents et compétences */}
      <div className="flex gap-10 m-4 flex-wrap justify-center">
        {/* Feedbacks récents */}
        <div className="bg-white dark:text-gray-200 dark:bg-secondary-dark-bg p-6 rounded-2xl">
          <div className="flex justify-between items-center gap-2">
            <p className="text-xl font-semibold">Feedbacks Récents</p>
            <DropDown currentMode={currentMode} />
          </div>
          
          <div className="mt-10 w-72 md:w-400">
            {loading.recentFeedbacks ? (
              Array.from({ length: 5 }, (_, i) => (
                <LoadingCard key={i} height="h-16" className="mt-4" />
              ))
            ) : errors.recentFeedbacks ? (
              <ErrorCard 
                error={errors.recentFeedbacks} 
                onRetry={() => actions.loadRecentFeedbacks(10)} 
              />
            ) : data.recentFeedbacks?.length > 0 ? (
              data.recentFeedbacks.map((feedback) => (
                <div key={feedback.id} className="flex justify-between mt-4 p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors">
                  <div className="flex gap-4">
                    <div className="bg-blue-100 text-blue-600 rounded-lg p-3 flex items-center justify-center w-12 h-12">
                      <FiMessageCircle />
                    </div>
                    <div>
                      <p className="text-md font-semibold">
                        {feedback.skill || 'Feedback général'}
                      </p>
                      <p className="text-sm text-gray-400">
                        {feedback.givenByName} → {feedback.receivedByName}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(feedback.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="flex">
                      {Array.from({ length: 5 }, (_, i) => (
                        <span 
                          key={i} 
                          className={`text-lg ${i < feedback.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="text-sm font-medium text-gray-600 mt-1">
                      {feedback.rating}/5
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                Aucun feedback récent
              </div>
            )}
          </div>
          
          <div className="flex justify-between items-center mt-5 border-t-1 border-color">
            <div className="mt-3">
              <Button
                color="white"
                bgColor={currentColor}
                text="Voir Tout"
                borderRadius="10px"
              />
            </div>
            <p className="text-gray-400 text-sm">
              {data.recentFeedbacks?.length || 0} feedbacks récents
            </p>
          </div>
        </div>

        {/* Analyse des compétences */}
        <div className="bg-white dark:text-gray-200 dark:bg-secondary-dark-bg p-6 rounded-2xl w-96 md:w-760">
          <div className="flex justify-between items-center gap-2 mb-10">
            <p className="text-xl font-semibold">Analyse des Compétences</p>
            <DropDown currentMode={currentMode} />
          </div>
          
          <div className="md:w-full overflow-auto">
            {loading.skillsAnalysis ? (
              <LoadingCard height="h-64" />
            ) : errors.skillsAnalysis ? (
              <ErrorCard 
                error={errors.skillsAnalysis} 
                height="h-64" 
                onRetry={actions.loadSkillsAnalysis} 
              />
            ) : (
              <div className="space-y-4">
                {/* Top compétences */}
                <div>
                  <h4 className="font-semibold text-lg mb-4">Top Compétences</h4>
                  {chartData.skills.topSkills.slice(0, 5).map((skill, index) => (
                    <div key={skill.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm font-bold">
                          {index + 1}
                        </div>
                        <span className="font-medium">{skill.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex">
                          {Array.from({ length: 5 }, (_, i) => (
                            <span 
                              key={i} 
                              className={`text-sm ${i < Math.round(skill.averageRating) ? 'text-yellow-400' : 'text-gray-300'}`}
                            >
                              ★
                            </span>
                          ))}
                        </div>
                        <span className="text-sm text-gray-600 font-medium">
                          {skill.averageRating.toFixed(1)}
                        </span>
                        <span className="text-xs text-gray-400">
                          ({skill.feedbackCount} avis)
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Compétences à améliorer */}
                {chartData.skills.improvementNeeded.length > 0 && (
                  <div className="mt-6">
                    <h4 className="font-semibold text-lg mb-4 text-orange-600">Compétences à Améliorer</h4>
                    {chartData.skills.improvementNeeded.slice(0, 3).map((skill) => (
                      <div key={skill.id} className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-900 rounded-lg mb-2">
                        <span className="font-medium">{skill.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-orange-600 font-medium">
                            {skill.averageRating.toFixed(1)}/5
                          </span>
                          <span className="text-xs bg-orange-200 text-orange-800 px-2 py-1 rounded">
                            Formation recommandée
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Section formations et statistiques complémentaires */}
      <div className="flex flex-wrap justify-center">
        {/* Formations recommandées */}
        <div className="md:w-400 bg-white dark:text-gray-200 dark:bg-secondary-dark-bg rounded-2xl p-6 m-3">
          <div className="flex justify-between">
            <p className="text-xl font-semibold">Formations Recommandées</p>
            <button type="button" className="text-xl font-semibold text-gray-500">
              <IoIosMore />
            </button>
          </div>

          <div className="mt-10">
            {loading.trainingRecommendations ? (
              Array.from({ length: 3 }, (_, i) => (
                <LoadingCard key={i} height="h-16" className="mt-4" />
              ))
            ) : errors.trainingRecommendations ? (
              <ErrorCard 
                error={errors.trainingRecommendations} 
                onRetry={actions.loadTrainingRecommendations} 
              />
            ) : data.trainingRecommendations?.length > 0 ? (
              data.trainingRecommendations.slice(0, 5).map((training, index) => (
                <div key={training.id || index} className="flex justify-between mt-4 w-full">
                  <div className="flex gap-4">
                    <button
                      type="button"
                      className="text-2xl hover:drop-shadow-xl text-white rounded-full p-3 bg-blue-500"
                    >
                      <FiBookOpen />
                    </button>
                    <div>
                      <p className="text-md font-semibold">
                        {training.name || training.description || `Formation #${index + 1}`}
                      </p>
                      <p className="text-sm text-gray-400">Formation recommandée</p>
                    </div>
                  </div>
                  <p className="text-green-600 text-sm font-medium">
                    {training.status || 'Disponible'}
                  </p>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                Aucune formation disponible
              </div>
            )}
            
            <div className="mt-4">
              <SparkLine 
                currentColor={currentColor} 
                id="training-sparkline" 
                height="160px" 
                type="Area" 
                data={SparklineAreaData} 
                width="320" 
                color="rgb(242, 252, 253)" 
              />
            </div>
          </div>
        </div>

        {/* Statistiques par type de feedback */}
        <div className="w-400 bg-white dark:text-gray-200 dark:bg-secondary-dark-bg rounded-2xl p-6 m-3">
          <div className="flex justify-between">
            <p className="text-xl font-semibold">Types de Feedback</p>
            <button type="button" className="text-xl font-semibold text-gray-400">
              <IoIosMore />
            </button>
          </div>
          
          <div className="mt-10">
            {loading.feedbackTypesStats ? (
              <LoadingCard height="h-48" />
            ) : errors.feedbackTypesStats ? (
              <ErrorCard 
                error={errors.feedbackTypesStats} 
                height="h-48" 
                onRetry={actions.loadFeedbackTypesStats} 
              />
            ) : (
              <div className="space-y-4">
                {chartData.feedbackTypes.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-4 h-4 rounded-full" 
                        style={{ backgroundColor: item.color }}
                      ></div>
                      <span className="font-medium">{item.name}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-lg">{item.value}</span>
                      <div className="text-xs text-gray-500">
                        {data.feedbackTypesStats?.total > 0 ? 
                          `${Math.round((item.value / data.feedbackTypesStats.total) * 100)}%` : 
                          '0%'
                        }
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-between items-center mt-5 border-t-1 border-color">
            <div className="mt-3">
              <Button
                color="white"
                bgColor={currentColor}
                text="Voir Détails"
                borderRadius="10px"
              />
            </div>
            <p className="text-gray-400 text-sm">
              {data.feedbackTypesStats?.total || 0} feedbacks total
            </p>
          </div>
        </div>

        {/* Activité récente */}
        <div className="w-400 bg-white dark:text-gray-200 dark:bg-secondary-dark-bg rounded-2xl p-6 m-3">
          <div className="flex justify-between">
            <p className="text-xl font-semibold">Activité Récente</p>
            <button type="button" className="text-xl font-semibold text-gray-500">
              <IoIosMore />
            </button>
          </div>
          
          <div className="mt-10">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">
                {data.generalStats?.activeUsers || 0}
              </div>
              <p className="text-gray-500 mb-4">Utilisateurs actifs ce mois</p>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center p-2 bg-blue-50 dark:bg-blue-900 rounded">
                <span className="text-sm">Feedbacks donnés</span>
                <span className="font-semibold">{data.generalStats?.feedbacksThisMonth || 0}</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-green-50 dark:bg-green-900 rounded">
                <span className="text-sm">Score moyen</span>
                <span className="font-semibold">
                  {data.generalStats?.averageRating ? 
                    `${data.generalStats.averageRating.toFixed(1)}/5` : 
                    '0/5'
                  }
                </span>
              </div>
              <div className="flex justify-between items-center p-2 bg-orange-50 dark:bg-orange-900 rounded">
                <span className="text-sm">Formations actives</span>
                <span className="font-semibold">{data.generalStats?.totalTrainings || 0}</span>
              </div>
            </div>
            
            <div className="mt-4">
              <Button
                color="white"
                bgColor={currentColor}
                text="Voir Rapport Complet"
                borderRadius="10px"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistiques;