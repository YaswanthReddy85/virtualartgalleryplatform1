import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router';
import { mockArtworks, mockSales } from '../data/mockData';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Separator } from '../components/ui/separator';
import { Palette, DollarSign, TrendingUp, Upload, Edit2, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function ArtistDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [newArtwork, setNewArtwork] = useState({
    title: '',
    medium: '',
    dimensions: '',
    price: '',
    description: '',
  });

  useEffect(() => {
    if (!user || user.role !== 'artist') {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user || user.role !== 'artist') {
    return null;
  }

  const artistArtworks = mockArtworks.filter(a => a.artistId === user.id || Math.random() > 0.5);
  const artistSales = mockSales.filter(s => s.artistId === user.id || artistArtworks.some(a => a.id === s.artworkId));
  
  const totalRevenue = artistSales
    .filter(s => s.status === 'completed')
    .reduce((sum, sale) => sum + sale.price, 0);

  const handleUploadArtwork = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Artwork uploaded successfully! It will be reviewed by curators.');
    setIsUploadOpen(false);
    setNewArtwork({ title: '', medium: '', dimensions: '', price: '', description: '' });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Palette className="h-8 w-8 text-green-600" />
          <div>
            <h1 className="text-3xl">Artist Dashboard</h1>
            <p className="text-gray-600">Manage your artworks and track sales</p>
          </div>
        </div>
        <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
          <DialogTrigger asChild>
            <Button>
              <Upload className="mr-2 h-4 w-4" />
              Upload Artwork
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Upload New Artwork</DialogTitle>
              <DialogDescription>Add a new artwork to your portfolio</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleUploadArtwork} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Artwork Title</Label>
                <Input
                  id="title"
                  value={newArtwork.title}
                  onChange={(e) => setNewArtwork({ ...newArtwork, title: e.target.value })}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="medium">Medium</Label>
                  <Input
                    id="medium"
                    placeholder="e.g., Oil on Canvas"
                    value={newArtwork.medium}
                    onChange={(e) => setNewArtwork({ ...newArtwork, medium: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dimensions">Dimensions</Label>
                  <Input
                    id="dimensions"
                    placeholder="e.g., 120 x 90 cm"
                    value={newArtwork.dimensions}
                    onChange={(e) => setNewArtwork({ ...newArtwork, dimensions: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Price (USD)</Label>
                <Input
                  id="price"
                  type="number"
                  placeholder="Enter price"
                  value={newArtwork.price}
                  onChange={(e) => setNewArtwork({ ...newArtwork, price: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your artwork..."
                  value={newArtwork.description}
                  onChange={(e) => setNewArtwork({ ...newArtwork, description: e.target.value })}
                  rows={4}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="image">Artwork Image</Label>
                <Input id="image" type="file" accept="image/*" required />
              </div>
              <Button type="submit" className="w-full">Upload Artwork</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Artworks</CardTitle>
            <Palette className="h-4 w-4 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{artistArtworks.length}</div>
            <p className="text-xs text-gray-600">In your portfolio</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Sales</CardTitle>
            <TrendingUp className="h-4 w-4 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{artistSales.length}</div>
            <p className="text-xs text-gray-600">Artworks sold</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">${totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-gray-600">Total earnings</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="artworks" className="space-y-6">
        <TabsList>
          <TabsTrigger value="artworks">My Artworks</TabsTrigger>
          <TabsTrigger value="sales">Sales</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* My Artworks */}
        <TabsContent value="artworks">
          <Card>
            <CardHeader>
              <CardTitle>My Artworks</CardTitle>
              <CardDescription>Manage your artwork listings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {artistArtworks.map(artwork => (
                  <Card key={artwork.id} className="overflow-hidden">
                    <div className="relative h-48">
                      <ImageWithFallback
                        src={artwork.image}
                        alt={artwork.title}
                        className="w-full h-full object-cover"
                      />
                      <Badge
                        className="absolute top-3 right-3"
                        variant={artwork.status === 'available' ? 'default' : 'secondary'}
                      >
                        {artwork.status}
                      </Badge>
                    </div>
                    <CardContent className="pt-4">
                      <h3 className="text-lg mb-1">{artwork.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">{artwork.year}</p>
                      <p className="text-lg font-semibold mb-3">${artwork.price.toLocaleString()}</p>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="flex-1">
                          <Edit2 className="mr-1 h-3 w-3" />
                          Edit
                        </Button>
                        <Button size="sm" variant="outline">
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Sales */}
        <TabsContent value="sales">
          <Card>
            <CardHeader>
              <CardTitle>Sales History</CardTitle>
              <CardDescription>Track your artwork sales and transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Artwork</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {artistSales.map(sale => {
                    const artwork = mockArtworks.find(a => a.id === sale.artworkId);
                    return (
                      <TableRow key={sale.id}>
                        <TableCell>{artwork?.title || 'Unknown'}</TableCell>
                        <TableCell>{new Date(sale.date).toLocaleDateString()}</TableCell>
                        <TableCell>${sale.price.toLocaleString()}</TableCell>
                        <TableCell>
                          <Badge variant={
                            sale.status === 'completed' ? 'default' :
                            sale.status === 'pending' ? 'secondary' : 'outline'
                          }>
                            {sale.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button size="sm" variant="outline">View Details</Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics */}
        <TabsContent value="analytics">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Performance Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Available Artworks</span>
                      <span className="text-sm font-semibold">
                        {artistArtworks.filter(a => a.status === 'available').length}
                      </span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green-500"
                        style={{
                          width: `${(artistArtworks.filter(a => a.status === 'available').length / artistArtworks.length) * 100}%`
                        }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Sold Artworks</span>
                      <span className="text-sm font-semibold">
                        {artistArtworks.filter(a => a.status === 'sold').length}
                      </span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500"
                        style={{
                          width: `${(artistArtworks.filter(a => a.status === 'sold').length / artistArtworks.length) * 100}%`
                        }}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Revenue Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Total Sales</span>
                    <span className="text-lg font-semibold">${totalRevenue.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Platform Fee (15%)</span>
                    <span className="text-lg">-${(totalRevenue * 0.15).toLocaleString()}</span>
                  </div>
                  <Separator className="my-2" />
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-semibold">Net Earnings</span>
                    <span className="text-xl font-semibold text-green-600">
                      ${(totalRevenue * 0.85).toLocaleString()}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}