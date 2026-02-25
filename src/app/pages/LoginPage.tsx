import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAuth, UserRole } from '../contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Image } from 'lucide-react';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('visitor');
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, password, selectedRole);
    
    // Navigate based on role
    switch (selectedRole) {
      case 'admin':
        navigate('/admin');
        break;
      case 'artist':
        navigate('/artist');
        break;
      case 'curator':
        navigate('/curator');
        break;
      default:
        navigate('/gallery');
    }
  };

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-12 px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <Image className="h-12 w-12 text-blue-600" />
          </div>
          <CardTitle className="text-2xl">Welcome to Virtual Gallery</CardTitle>
          <CardDescription>
            Choose your role and sign in to continue
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={selectedRole} onValueChange={(value) => setSelectedRole(value as UserRole)}>
            <TabsList className="grid w-full grid-cols-4 mb-6">
              <TabsTrigger value="visitor">Visitor</TabsTrigger>
              <TabsTrigger value="artist">Artist</TabsTrigger>
              <TabsTrigger value="curator">Curator</TabsTrigger>
              <TabsTrigger value="admin">Admin</TabsTrigger>
            </TabsList>
            
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {/* Role descriptions */}
              <TabsContent value="visitor" className="mt-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-blue-900">
                    As a <strong>Visitor</strong>, you can browse artworks, participate in virtual tours, and make purchases.
                  </p>
                </div>
              </TabsContent>
              
              <TabsContent value="artist" className="mt-4">
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-sm text-green-900">
                    As an <strong>Artist</strong>, you can upload and manage artwork listings, interact with buyers, and track sales.
                  </p>
                </div>
              </TabsContent>
              
              <TabsContent value="curator" className="mt-4">
                <div className="bg-orange-50 p-4 rounded-lg">
                  <p className="text-sm text-orange-900">
                    As a <strong>Curator</strong>, you can organize exhibitions, provide insights on artworks, and manage gallery content.
                  </p>
                </div>
              </TabsContent>
              
              <TabsContent value="admin" className="mt-4">
                <div className="bg-purple-50 p-4 rounded-lg">
                  <p className="text-sm text-purple-900">
                    As an <strong>Admin</strong>, you can manage platform content, user roles, and gallery settings.
                  </p>
                </div>
              </TabsContent>

              <Button type="submit" className="w-full" size="lg">
                Sign In as {selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)}
              </Button>
            </form>

            <div className="mt-6 text-center text-sm text-gray-600">
              <p>Demo Mode: Use any email and password to login</p>
            </div>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}