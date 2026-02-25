import { useState } from 'react';
import { Link } from 'react-router';
import { mockArtworks, mockExhibitions } from '../data/mockData';
import { Card, CardContent, CardFooter } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Search, Filter, DollarSign } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function GalleryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStyle, setFilterStyle] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('title');

  const filteredArtworks = mockArtworks
    .filter(artwork => {
      const matchesSearch = artwork.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          artwork.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          artwork.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesStyle = filterStyle === 'all' || artwork.style === filterStyle;
      const matchesStatus = filterStatus === 'all' || artwork.status === filterStatus;
      return matchesSearch && matchesStyle && matchesStatus;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'year':
          return b.year - a.year;
        default:
          return a.title.localeCompare(b.title);
      }
    });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl mb-2">Art Gallery</h1>
        <p className="text-xl text-gray-600">Explore our diverse collection of artworks from around the world</p>
      </div>

      <Tabs defaultValue="artworks" className="mb-8">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="artworks">Artworks</TabsTrigger>
          <TabsTrigger value="exhibitions">Exhibitions</TabsTrigger>
        </TabsList>

        <TabsContent value="artworks" className="space-y-6">
          {/* Search and Filters */}
          <div className="bg-white p-6 rounded-lg border space-y-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by title, artist, or tags..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={filterStyle} onValueChange={setFilterStyle}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Filter by style" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Styles</SelectItem>
                  <SelectItem value="Neo-Renaissance">Neo-Renaissance</SelectItem>
                  <SelectItem value="Abstract Expressionism">Abstract Expressionism</SelectItem>
                  <SelectItem value="Neoclassical">Neoclassical</SelectItem>
                  <SelectItem value="Neo-Impressionism">Neo-Impressionism</SelectItem>
                  <SelectItem value="Digital/New Media">Digital/New Media</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="available">Available</SelectItem>
                  <SelectItem value="sold">Sold</SelectItem>
                  <SelectItem value="on-loan">On Loan</SelectItem>
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="title">Title (A-Z)</SelectItem>
                  <SelectItem value="price-asc">Price (Low to High)</SelectItem>
                  <SelectItem value="price-desc">Price (High to Low)</SelectItem>
                  <SelectItem value="year">Year (Newest)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Artworks Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredArtworks.map(artwork => (
              <Card key={artwork.id} className="overflow-hidden hover:shadow-lg transition">
                <div className="relative h-64">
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
                  <h3 className="text-lg mb-1 line-clamp-1">{artwork.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">{artwork.artist}</p>
                  <p className="text-xs text-gray-500 mb-2">{artwork.year} • {artwork.medium}</p>
                  <div className="flex items-center gap-2 mb-3">
                    <DollarSign className="h-4 w-4 text-green-600" />
                    <span className="font-semibold">${artwork.price.toLocaleString()}</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {artwork.tags.slice(0, 2).map(tag => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter>
                  <Link to={`/artwork/${artwork.id}`} className="w-full">
                    <Button className="w-full" variant="outline">View Details</Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>

          {filteredArtworks.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No artworks found matching your criteria.</p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="exhibitions" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockExhibitions.map(exhibition => {
              const artworks = mockArtworks.filter(a => exhibition.artworkIds.includes(a.id));
              return (
                <Card key={exhibition.id}>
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
                    <p className="text-sm text-gray-600 mb-2">{exhibition.description}</p>
                    <p className="text-xs text-gray-500 mb-2">
                      Curated by {exhibition.curatorName}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(exhibition.startDate).toLocaleDateString()} - {new Date(exhibition.endDate).toLocaleDateString()}
                    </p>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full" variant="outline">
                      View Exhibition
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
