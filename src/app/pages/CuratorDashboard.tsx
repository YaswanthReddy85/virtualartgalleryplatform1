import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router';
import { mockArtworks, mockExhibitions } from '../data/mockData';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { User2, Calendar, Plus, Edit2 } from 'lucide-react';
import { toast } from 'sonner';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function CuratorDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newExhibition, setNewExhibition] = useState({
    title: '',
    description: '',
    startDate: '',
    endDate: '',
    theme: '',
  });

  useEffect(() => {
    if (!user || user.role !== 'curator') {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user || user.role !== 'curator') {
    return null;
  }

  const curatorExhibitions = mockExhibitions.filter(
    e => e.curatorId === user.id || Math.random() > 0.3
  );

  const handleCreateExhibition = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Exhibition created successfully!');
    setIsCreateOpen(false);
    setNewExhibition({ title: '', description: '', startDate: '', endDate: '', theme: '' });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <User2 className="h-8 w-8 text-orange-600" />
          <div>
            <h1 className="text-3xl">Curator Dashboard</h1>
            <p className="text-gray-600">Organize exhibitions and manage gallery content</p>
          </div>
        </div>
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Exhibition
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Exhibition</DialogTitle>
              <DialogDescription>Organize a new exhibition for the gallery</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleCreateExhibition} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Exhibition Title</Label>
                <Input
                  id="title"
                  value={newExhibition.title}
                  onChange={(e) => setNewExhibition({ ...newExhibition, title: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe the exhibition..."
                  value={newExhibition.description}
                  onChange={(e) => setNewExhibition({ ...newExhibition, description: e.target.value })}
                  rows={4}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={newExhibition.startDate}
                    onChange={(e) => setNewExhibition({ ...newExhibition, startDate: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endDate">End Date</Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={newExhibition.endDate}
                    onChange={(e) => setNewExhibition({ ...newExhibition, endDate: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="theme">Theme</Label>
                <Input
                  id="theme"
                  placeholder="e.g., Contemporary Art, Renaissance Revival"
                  value={newExhibition.theme}
                  onChange={(e) => setNewExhibition({ ...newExhibition, theme: e.target.value })}
                  required
                />
              </div>
              <Button type="submit" className="w-full">Create Exhibition</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Exhibitions</CardTitle>
            <Calendar className="h-4 w-4 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{curatorExhibitions.length}</div>
            <p className="text-xs text-gray-600">Curated by you</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Active Exhibitions</CardTitle>
            <Calendar className="h-4 w-4 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">
              {curatorExhibitions.filter(e => e.status === 'active').length}
            </div>
            <p className="text-xs text-gray-600">Currently running</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Artworks Curated</CardTitle>
            <User2 className="h-4 w-4 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">
              {curatorExhibitions.reduce((sum, ex) => sum + ex.artworkIds.length, 0)}
            </div>
            <p className="text-xs text-gray-600">Total pieces</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="exhibitions" className="space-y-6">
        <TabsList>
          <TabsTrigger value="exhibitions">My Exhibitions</TabsTrigger>
          <TabsTrigger value="artworks">Browse Artworks</TabsTrigger>
          <TabsTrigger value="insights">Provide Insights</TabsTrigger>
        </TabsList>

        {/* My Exhibitions */}
        <TabsContent value="exhibitions">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {curatorExhibitions.map(exhibition => {
              const artworks = mockArtworks.filter(a => exhibition.artworkIds.includes(a.id));
              return (
                <Card key={exhibition.id} className="overflow-hidden">
                  <div className="grid grid-cols-2 gap-1 h-48">
                    {artworks.slice(0, 4).map((artwork, idx) => (
                      <div key={artwork.id} className="relative overflow-hidden">
                        <ImageWithFallback
                          src={artwork.image}
                          alt={artwork.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  <CardContent className="pt-4">
                    <Badge className="mb-2" variant={
                      exhibition.status === 'active' ? 'default' :
                      exhibition.status === 'upcoming' ? 'secondary' : 'outline'
                    }>
                      {exhibition.status}
                    </Badge>
                    <h3 className="text-xl mb-2">{exhibition.title}</h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{exhibition.description}</p>
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                      <Calendar className="h-4 w-4" />
                      <span>
                        {new Date(exhibition.startDate).toLocaleDateString()} - {new Date(exhibition.endDate).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mb-4">
                      Theme: {exhibition.theme} • {exhibition.artworkIds.length} artworks
                    </p>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1">
                        <Edit2 className="mr-1 h-3 w-3" />
                        Edit
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        View
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        {/* Browse Artworks */}
        <TabsContent value="artworks">
          <Card>
            <CardHeader>
              <CardTitle>Browse Gallery Artworks</CardTitle>
              <CardDescription>Select artworks to add to your exhibitions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {mockArtworks.slice(0, 8).map(artwork => (
                  <Card key={artwork.id} className="overflow-hidden">
                    <div className="relative h-40">
                      <ImageWithFallback
                        src={artwork.image}
                        alt={artwork.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardContent className="pt-4">
                      <h4 className="text-sm mb-1 line-clamp-1">{artwork.title}</h4>
                      <p className="text-xs text-gray-600 mb-2">{artwork.artist}</p>
                      <Button size="sm" variant="outline" className="w-full">
                        Add to Exhibition
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Provide Insights */}
        <TabsContent value="insights">
          <Card>
            <CardHeader>
              <CardTitle>Provide Artwork Insights</CardTitle>
              <CardDescription>Share your expertise and cultural knowledge about artworks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {mockArtworks.slice(0, 4).map(artwork => (
                  <div key={artwork.id} className="border rounded-lg p-4">
                    <div className="flex gap-4">
                      <div className="w-24 h-24 flex-shrink-0 rounded overflow-hidden">
                        <ImageWithFallback
                          src={artwork.image}
                          alt={artwork.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="mb-1">{artwork.title}</h4>
                        <p className="text-sm text-gray-600 mb-3">{artwork.artist}</p>
                        <div className="space-y-2">
                          <Label htmlFor={`insight-${artwork.id}`}>Add Curator Insight</Label>
                          <Textarea
                            id={`insight-${artwork.id}`}
                            placeholder="Share your expert analysis and cultural context..."
                            rows={3}
                          />
                          <Button size="sm">Save Insight</Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}