import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Message } from 'primereact/message';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  // Maneja el inicio de sesión
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await login(username, password);
      navigate('/home');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full relative overflow-hidden bg-white">
      
      {/* Panel izquierdo (solo visible en pantallas medianas o mayores) */}
      <div className="hidden md:flex flex-column justify-content-center align-items-center md:w-7 lg:w-7 relative z-2 text-center"
           style={{
             background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)',
             color: '#ffffff'
           }}>
        
        <div className="flex flex-column align-items-center" style={{ maxWidth: '800px' }}>
          <img 
            src="/tip_logo.png" 
            alt="TIP Logo" 
            style={{ width: '180px', filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.1))' }} 
            className="mb-6" 
          />

          <h1 className="text-white text-6xl font-bold mb-4">
            Bienvenido al Sistema TIP
          </h1>
          
          <p className="text-white text-2xl line-height-3 px-6 font-light opacity-90">
            Plataforma corporativa para la gestión integral, monitoreo y control de infraestructura de telecomunicaciones.
          </p>
        </div>

        <div className="text-white opacity-60 text-sm absolute bottom-0 mb-6 font-medium">
          &copy; 2025 Inpro Telecom. Derechos reservados.
        </div>
      </div>

      {/* Panel derecho: formulario */}
      <div className="flex flex-column w-full md:w-5 lg:w-5 bg-white relative z-1 shadow-6">

        <div className="flex-1 flex align-items-center justify-content-center px-5 lg:px-6">
          <div className="w-full">
                
            <div className="mb-6 text-center">
              <h2 className="text-900 text-3xl font-bold mb-2">¡Bienvenido de vuelta!</h2>
              <p className="text-600">Por favor, identifíquese para continuar.</p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-column gap-5">
              
              {/* Usuario */}
              <div>
                <label htmlFor="username" className="block text-900 font-semibold mb-2 ml-1">
                  Usuario
                </label>
                <div className="relative w-full">
                  <i className="pi pi-user absolute text-500 text-xl"
                     style={{ left: '1.2rem', top: '50%', transform: 'translateY(-50%)', zIndex: 10 }} />
                  
                  <InputText 
                    id="username" 
                    value={username} 
                    onChange={(e) => setUsername(e.target.value)} 
                    className="w-full p-3 pl-6 border-round-md bg-white border-gray-300 text-lg shadow-input focus:border-blue-800" 
                    placeholder="Usuario"
                    style={{ paddingLeft: '3rem' }}
                  />
                </div>
              </div>

              {/* Contraseña */}
              <div>
                <label htmlFor="password" className="block text-900 font-semibold mb-2 ml-1">
                  Contraseña
                </label>

                <div className="relative w-full">
                  <i className="pi pi-lock absolute text-500 text-xl" 
                     style={{ left: '1.2rem', top: '50%', transform: 'translateY(-50%)', zIndex: 10 }} />
                  
                  <InputText 
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full p-3 pl-6 border-round-md bg-white border-gray-300 text-lg shadow-input focus:border-blue-800"
                    placeholder="••••••••"
                    style={{ paddingLeft: '3rem', paddingRight: '3rem' }}
                  />

                  <i 
                    className={`pi ${showPassword ? 'pi-eye-slash' : 'pi-eye'} absolute cursor-pointer text-500 text-xl`}
                    style={{ right: '1.2rem', top: '50%', transform: 'translateY(-50%)', zIndex: 10 }}
                    onClick={() => setShowPassword(!showPassword)}
                  />
                </div>
                
                <div className="flex justify-content-end mt-2">
                  <a className="text-sm font-medium text-blue-800 cursor-pointer hover:underline">
                    ¿Recuperar contraseña?
                  </a>
                </div>
              </div>

              {error && <Message severity="error" text={error} className="w-full" />}

              <Button 
                label="INICIAR SESIÓN" 
                loading={loading} 
                type="submit"
                style={{ backgroundColor: '#0f172a', borderColor: '#0f172a' }}
                className="w-full p-3 text-lg font-bold border-round-md shadow-3 mt-4 hover:scale-105 transition-transform transition-duration-200" 
              />

            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
