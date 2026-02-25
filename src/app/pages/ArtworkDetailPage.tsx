import { useParams, useNavigate, Link } from 'react-router';
import { mockArtworks, mockExhibitions } from '../data/mockData';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Separator } from '../components/ui/separator';
import { ArrowLeft, DollarSign, MapPin, Calendar, User, Share2, Heart } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useState } from 'react';
import { toast } from 'sonner';
import { useAuth } from '../contexts/AuthContext';

export function ArtworkDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [isFavorite, setIsFavorite] = useState(false);
  
  const artwork = mockArtworks.find(a => a.id === id);
  
  if (!artwork) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h2 className="text-2xl mb-4">Artwork not found</h2>
          <Button onClick={() => navigate('/gallery')}>Back to Gallery</Button>
        </div>
      </div>
    );
  }

  const exhibition = artwork.exhibitionId 
    ? mockExhibitions.find(e => e.id === artwork.exhibitionId)
    : null;

  const relatedArtworks = mockArtworks
    .filter(a => a.id !== artwork.id && (a.style === artwork.style || a.period === artwork.period))
    .slice(0, 3);

  const handlePurchase = () => {
    if (!isAuthenticated) {
      toast.error('Please login to make a purchase');
      navigate('/login');
      return;
    }
    if (artwork.status !== 'available') {
      toast.error('This artwork is not available for purchase');
      return;
    }
    toast.success('Purchase initiated! Our team will contact you shortly.');
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied to clipboard!');
  };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
    toast.success(isFavorite ? 'Removed from favorites' : 'Added to favorites');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <Button
        variant="ghost"
        onClick={() => navigate('/gallery')}
        className="mb-6"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Gallery
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Image */}
        <div className="relative">
          <div className="sticky top-24">
            <div className="relative rounded-lg overflow-hidden">
              <ImageWithFallback
                src={artwork.image}
                alt={artwork.title}
                className="w-full h-auto"
              />
              <Badge
                className="absolute top-4 right-4"
                variant={artwork.status === 'available' ? 'default' : 'secondary'}
              >
                {artwork.status}
              </Badge>
            </div>
            <div className="flex gap-2 mt-4">
              <Button variant="outline" className="flex-1" onClick={toggleFavorite}>
                <Heart className={`mr-2 h-4 w-4 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
                {isFavorite ? 'Favorited' : 'Add to Favorites'}
              </Button>
              <Button variant="outline" onClick={handleShare}>
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Details */}
        <div>
          <div className="mb-6">
            <h1 className="text-4xl mb-3">{artwork.title}</h1>
            <div className="flex items-center gap-2 text-gray-600 mb-2">
              <User className="h-4 w-4" />
              <span className="text-lg">{artwork.artist}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600 mb-2">
              <Calendar className="h-4 w-4" />
              <span>{artwork.year}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600 mb-4">
              <MapPin className="h-4 w-4" />
              <span>{artwork.location}</span>
            </div>
            {exhibition && (
              <Badge variant="outline" className="mb-4">
                Currently in: {exhibition.title}
              </Badge>
            )}
          </div>

          <Separator className="my-6" />

          {/* Price and Purchase */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-4">
              <DollarSign className="h-6 w-6 text-green-600" />
              <span className="text-3xl font-semibold">${artwork.price.toLocaleString()}</span>
            </div>
            <Button
              size="lg"
              className="w-full"
              onClick={handlePurchase}
              disabled={artwork.status !== 'available'}
            >
              {artwork.status === 'available' ? 'Purchase Artwork' : 'Not Available'}
            </Button>
          </div>

          <Separator className="my-6" />

          {/* Specifications */}
          <Card>
            <CardHeader>
              <CardTitle>Specifications</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Medium</p>
                  <p className="font-medium">{artwork.medium}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Dimensions</p>
                  <p className="font-medium">{artwork.dimensions}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Period</p>
                  <p className="font-medium">{artwork.period}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Style</p>
                  <p className="font-medium">{artwork.style}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-4">
            {artwork.tags.map(tag => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs for Description and Cultural History */}
      <Tabs defaultValue="description" className="mb-12">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="description">Description</TabsTrigger>
          <TabsTrigger value="history">Cultural History</TabsTrigger>
        </TabsList>
        
        <TabsContent value="description">
          <Card>
            <CardHeader>
              <CardTitle>About This Artwork</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">{artwork.description}</p>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Cultural & Historical Context</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {artwork.culturalHistory}
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Related Artworks */}
      {relatedArtworks.length > 0 && (
        <div>
          <h2 className="text-2xl mb-6">Related Artworks</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedArtworks.map(related => (
              <Card key={related.id} className="overflow-hidden hover:shadow-lg transition">
                <div className="relative h-48">
                  <ImageWithFallback
                    src={related.image}
                    alt={related.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="pt-4">
                  <h3 className="text-lg mb-1 line-clamp-1">{related.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">{related.artist}</p>
                  <Link to={`/artwork/${related.id}`}>
                    <Button variant="outline" className="w-full">View Details</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
