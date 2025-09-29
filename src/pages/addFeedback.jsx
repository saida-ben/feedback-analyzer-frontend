import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AddFeedback = () => {
  const [formData, setFormData] = useState({
    comment: "",
    rating: "",
    trainingRecommendationId: "",
    receivedById: "",
    categorieId: "",
    skillId: "",
    context: "",
    status: "PENDING",
    feedbackQuality: "",
    feedbackType: "",
    improvement: "",
    isAnonymous: true,
    priority: "",
    visibility: "PRIVATE",
    strengths: ""
  });

  const [users, setUsers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [skills, setSkills] = useState([]);
  const [trainings, setTrainings] = useState([]);

  const navigate = useNavigate();

useEffect(() => {
  const fetchData = async () => {
    try {
      const [usersRes, categoriesRes, skillsRes, trainingsRes] = await Promise.all([
        fetch("http://localhost:8080/spring-boot/api/users"),
        fetch("http://localhost:8080/spring-boot/api/categories"),
        fetch("http://localhost:8080/spring-boot/api/skills"),
        fetch("http://localhost:8080/spring-boot/api/trainings")
      ]);

      const users = await usersRes.json();
      const categories = await categoriesRes.json();
      const skills = await skillsRes.json();
      const trainings = await trainingsRes.json();

      console.log('Users:', users);
      console.log('Categories:', categories);
      console.log('Skills:', skills);
      console.log('Trainings:', trainings);

      setUsers(users);
      setCategories(categories);
      setSkills(skills);
      setTrainings(trainings);
    } catch (err) {
      console.error("Erreur chargement listes:", err);
    }
  };
  fetchData();
}, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost:8080/spring-boot/api/feedbacks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
// Dans handleSubmit, modifiez le corps de la requête :
body: JSON.stringify({
  comment: formData.comment,
  rating: parseInt(formData.rating),
  context: formData.context,
  status: formData.status,
  feedbackQuality: formData.feedbackQuality,
  feedbackType: formData.feedbackType,
  improvements: formData.improvement, // correction du nom
  strengths: formData.strengths,
  isAnonymous: formData.isAnonymous,
  priority: formData.priority,
  visibility: formData.visibility,
  trainingRecommendation: formData.trainingRecommendationId ? { id: parseInt(formData.trainingRecommendationId) } : null,
  receivedBy: formData.receivedById ? { id: parseInt(formData.receivedById) } : null,
  category: formData.categorieId ? { id: parseInt(formData.categorieId) } : null, // correction du nom
  skill: formData.skillId ? { id: parseInt(formData.skillId) } : null
}),
      });

      if (res.ok) {
        const data = await res.json();
        console.log("Réponse serveur :", data);
        navigate('/Orders');
      } else {
        const errorData = await res.text();
        console.error("Erreur serveur:", errorData);
      }
    } catch (err) {
      console.error("Erreur réseau:", err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md w-full max-w-md space-y-4">
        <h2 className="text-2xl font-semibold text-center mb-4">Ajouter un Feedback</h2>

        <input
          type="text"
          name="comment"
          placeholder="Commentaire"
          value={formData.comment}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        <input
          type="number"
          name="rating"
          placeholder="Note (1-5)"
          min={1} max={5}
          value={formData.rating}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        <input
          type="text"
          name="context"
          placeholder="Contexte"
          value={formData.context}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="text"
          name="strengths"
          placeholder="Points forts"
          value={formData.strengths}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="text"
          name="improvement"
          placeholder="Axes d'amélioration"
          value={formData.improvement}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          name="trainingRecommendationId"
          value={formData.trainingRecommendationId}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md"
          required
        >
          <option value="">Choisir formation</option>
          {trainings.map(t => <option key={t.id} value={t.id}>{t.subject}</option>)}
        </select>

        <select
          name="receivedById"
          value={formData.receivedById}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md"
          required
        >
          <option value="">Choisir utilisateur cible</option>
          {users.map(u => <option key={u.id} value={u.id}>{u.firstName} {u.lastName}</option>)}
        </select>

        <select
          name="categorieId"
          value={formData.categorieId}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md"
        >
          <option value="">Choisir catégorie</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>

        <select
          name="skillId"
          value={formData.skillId}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md"
        >
          <option value="">Choisir skill</option>
          {skills.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>

        <select
          name="feedbackQuality"
          value={formData.feedbackQuality}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md"
        >
          <option value="">Qualité du feedback</option>
          <option value="POSITIVE">Positif</option>
          <option value="CONSTRUCTIVE">Constructif</option>
          <option value="NEGATIVE">Négatif</option>
        </select>

        <select
          name="feedbackType"
          value={formData.feedbackType}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md"
        >
          <option value="">Type de feedback</option>
          <option value="peer_to_peer">Peer</option>
          <option value="manager_to_employee">Manager</option>
          <option value="self_feedback">Self</option>
          <option value="customer_feedback">Client</option>
        </select>

        <select
          name="priority"
          value={formData.priority}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md"
        >
          <option value="">Priorité</option>
          <option value="LOW">Faible</option>
          <option value="MEDIUM">Moyenne</option>
          <option value="HIGH">Haute</option>
        </select>

        <select
          name="visibility"
          value={formData.visibility}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md"
        >
          <option value="PRIVATE">Privé</option>
          <option value="PUBLIC">Public</option>
        </select>

        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            name="isAnonymous"
            checked={formData.isAnonymous}
            onChange={handleChange}
          />
          <span>Anonyme</span>
        </label>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-300"
        >
          Ajouter Feedback
        </button>
      </form>
    </div>
  );
};

export default AddFeedback;
