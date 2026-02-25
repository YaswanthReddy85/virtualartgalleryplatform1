import { Link } from 'react-router';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { ArrowRight, Image, Video, Users, Palette } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1651787646556-3c1196621b1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBnYWxsZXJ5JTIwaW50ZXJpb3IlMjBtdXNldW18ZW58MXx8fHwxNzcxOTA3Njk1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Virtual Gallery"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="text-5xl md:text-6xl mb-6">Experience Art Without Boundaries</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            Explore masterpieces from around the world, learn their cultural history, and embark on virtual tours from anywhere.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/gallery">
              <Button size="lg" className="w-full sm:w-auto">
                Explore Gallery
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/virtual-tour">
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-white/10 text-white border-white hover:bg-white/20">
                Start Virtual Tour
                <Video className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Discover Our Platform</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A comprehensive platform for art lovers, artists, curators, and collectors
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Image className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl mb-2">Browse Artworks</h3>
                <p className="text-gray-600 mb-4">
                  Explore thousands of artworks with detailed information and cultural history
                </p>
                <Link to="/gallery" className="text-blue-600 hover:underline inline-flex items-center">
                  View Gallery <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <Video className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="text-xl mb-2">Virtual Tours</h3>
                <p className="text-gray-600 mb-4">
                  Experience immersive virtual tours of curated exhibitions and galleries
                </p>
                <Link to="/virtual-tour" className="text-blue-600 hover:underline inline-flex items-center">
                  Start Tour <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <Palette className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="text-xl mb-2">For Artists</h3>
                <p className="text-gray-600 mb-4">
                  Upload your artwork, manage listings, and connect with buyers worldwide
                </p>
                <Link to="/login" className="text-blue-600 hover:underline inline-flex items-center">
                  Artist Portal <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-orange-600" />
                </div>
                <h3 className="text-xl mb-2">For Curators</h3>
                <p className="text-gray-600 mb-4">
                  Organize exhibitions, provide insights, and manage gallery content
                </p>
                <Link to="/login" className="text-blue-600 hover:underline inline-flex items-center">
                  Curator Portal <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Role-based Access Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Join Our Community</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Whether you're an art enthusiast, artist, curator, or administrator, we have the perfect experience for you
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-lg text-white">
              <h3 className="text-2xl mb-3">Visitor</h3>
              <ul className="space-y-2 mb-4">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Browse artworks</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Virtual tours</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Make purchases</span>
                </li>
              </ul>
              <Link to="/gallery">
                <Button variant="outline" className="w-full border-white text-white hover:bg-white/10">
                  Start Exploring
                </Button>
              </Link>
            </div>

            <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-lg text-white">
              <h3 className="text-2xl mb-3">Artist</h3>
              <ul className="space-y-2 mb-4">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Upload artworks</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Track sales</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Interact with buyers</span>
                </li>
              </ul>
              <Link to="/login">
                <Button variant="outline" className="w-full border-white text-white hover:bg-white/10">
                  Artist Login
                </Button>
              </Link>
            </div>

            <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-6 rounded-lg text-white">
              <h3 className="text-2xl mb-3">Curator</h3>
              <ul className="space-y-2 mb-4">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Organize exhibitions</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Provide insights</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Manage content</span>
                </li>
              </ul>
              <Link to="/login">
                <Button variant="outline" className="w-full border-white text-white hover:bg-white/10">
                  Curator Login
                </Button>
              </Link>
            </div>

            <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-lg text-white">
              <h3 className="text-2xl mb-3">Admin</h3>
              <ul className="space-y-2 mb-4">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Manage platform</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>User roles</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Gallery settings</span>
                </li>
              </ul>
              <Link to="/login">
                <Button variant="outline" className="w-full border-white text-white hover:bg-white/10">
                  Admin Login
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl mb-4">Ready to Begin Your Art Journey?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of art enthusiasts, artists, and curators in our virtual gallery
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/gallery">
              <Button size="lg" variant="outline" className="w-full sm:w-auto border-white text-white hover:bg-white/10">
                Explore Now
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" className="w-full sm:w-auto bg-white text-blue-600 hover:bg-gray-100">
                Sign Up
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
