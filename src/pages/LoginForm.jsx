import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:8080/spring-boot/api/auth/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (res.ok) {
        const data = await res.json();
        
        // Stocker le token et les infos de base
        localStorage.setItem('token', data.accessToken);
        localStorage.setItem('role', data.role);
        localStorage.setItem('userId', data.id);

        // Créer l'objet utilisateur complet et le stocker
        const userObject = {
          id: data.id,
          email: data.email || email, // Utiliser l'email de la réponse ou celui saisi
          firstName: data.firstName || data.prenom || data.name || email.split('@')[0], // Différentes possibilités
          lastName: data.lastName || data.nom || '',
          role: data.role,
          department: data.department || null,
          team: data.team || null
        };
        
        localStorage.setItem('user', JSON.stringify(userObject));

        // Décoder le token et afficher les infos dans la console
        const decoded = jwtDecode(data.accessToken);
        console.log("=== Infos utilisateur depuis le token ===");
        console.log("Email :", decoded.sub);
        console.log("Rôle :", data.role);
        console.log("User Object stocké :", userObject);
        console.log("Expiration :", new Date(decoded.exp * 1000).toLocaleString());

        // Rediriger vers le dashboard principal au lieu de /orders
        navigate('/statistiques'); // ou navigate('/dashboard');
      } else {
        const errorData = await res.json();
        alert(errorData.message || 'Erreur de connexion');
      }
    } catch (err) {
      console.error('Erreur lors de la connexion:', err);
      alert('Erreur réseau');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Connexion</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-300"
          >
            Se connecter
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginForm;