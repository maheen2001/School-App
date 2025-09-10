import { useState} from "react";
import { useNavigate } from "react-router-dom";
const Login =()  =>
{
     const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    Navigate("/welcome");
  };
  const Navigate=useNavigate();
    return(
        <div className="min-h-screen bg-white flex flex-col items-center">
      {/* --------- Green Header Arc --------- */}
      <div className="relative w-full h-64 overflow-hidden">
        <div className="absolute -top-40 w-full h-96 bg-green-400 rounded-b-full"></div>

        {/* Logo at bottom center */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
          <div className="bg-white p-4 rounded-full border-4 border-green-500">
            <img src="/image/Rectangle.png" alt="Logo" className="w-20 h-20" />
          </div>
        </div>
      </div>
      <div>
       <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-800 mb-1">
              Username
            </label>
            <div className="border-b border-gray-200 pb-2">
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-0 py-1 bg-transparent border-none  text-gray-900 font-medium"
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-800 mb-1">
              Password
            </label>
            <div className="border-b border-gray-200 pb-2 flex items-center">
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-0 py-1 bg-transparent border-none  text-gray-900 font-mono "
                placeholder=""
              />
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg "
            >
              Login
            </button>
          </div>
        </form>
      </div>
      </div>
    )
}
export default Login;