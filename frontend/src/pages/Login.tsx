import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import Layout from '@/Components/Layout';
import { Helmet } from 'react-helmet-async';
import { Button } from '@/components/ui/button';
import { Eye, EyeOff } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation() as any;
  const from = location.state?.from?.pathname || '/dashboard';

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err: any) {
      const errorData = err.response?.data;
      
      // Check if user needs email verification
      if (errorData?.requiresVerification) {
        navigate('/verify-email', {
          state: {
            userId: errorData.userId,
            email: errorData.email
          }
        });
        return;
      }
      
      setError(errorData?.message || 'Login failed');
    }
  };

  return (
    <Layout>
      <Helmet>
        <title>Login - News Portal</title>
      </Helmet>
      <div className="min-h-[calc(100vh-200px)] w-full flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          <div className="bg-card border border-border rounded-3xl shadow-2xl p-8">
            <div className="mb-8">
              <h2 className="text-center text-4xl font-bold text-foreground mb-2">
                Sign in
              </h2>
            </div>
            <form className="space-y-4" onSubmit={onSubmit}>
              {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}
              <div className="space-y-4">
                <div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="appearance-none relative block w-full px-6 py-4 border-0 placeholder-gray-500 text-gray-800 bg-white rounded-2xl focus:outline-none focus:ring-0 text-base font-medium"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div>
                  <div className="relative">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      required
                      className="appearance-none relative block w-full px-6 py-4 pr-14 border-0 placeholder-gray-500 text-gray-800 bg-white rounded-2xl focus:outline-none focus:ring-0 text-base font-medium"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-5 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-800 transition-colors"
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <Button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-4 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-base"
                >
                  {loading ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Signing in...
                    </div>
                  ) : (
                    'Sign in'
                  )}
                </Button>
              </div>

              <div className="text-center mt-4">
                <Link to="/forgot-password" className="text-accent hover:text-accent/80 text-sm font-semibold">
                  Forgot Password?
                </Link>
              </div>
            </form>

            <div className="mt-6">
              <Link to="/register">
                <button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-4 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 text-base">
                  Sign up
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
