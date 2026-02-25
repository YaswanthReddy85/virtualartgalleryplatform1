import { useState } from 'react';
import { mockArtworks, mockExhibitions } from '../data/mockData';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ChevronLeft, ChevronRight, Info, Volume2, VolumeX, Maximize } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { motion, AnimatePresence } from 'motion/react';

export function VirtualTourPage() {
  const [currentExhibitionIndex, setCurrentExhibitionIndex] = useState(0);
  const [currentArtworkIndex, setCurrentArtworkIndex] = useState(0);
  const [showInfo, setShowInfo] = useState(true);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const currentExhibition = mockExhibitions[currentExhibitionIndex];
  const exhibitionArtworks = mockArtworks.filter(a => 
    currentExhibition.artworkIds.includes(a.id)
  );
  const currentArtwork = exhibitionArtworks[currentArtworkIndex];

  const goToNextArtwork = () => {
    if (currentArtworkIndex < exhibitionArtworks.length - 1) {
      setCurrentArtworkIndex(currentArtworkIndex + 1);
    } else if (currentExhibitionIndex < mockExhibitions.length - 1) {
      setCurrentExhibitionIndex(currentExhibitionIndex + 1);
      setCurrentArtworkIndex(0);
    }
  };

  const goToPreviousArtwork = () => {
    if (currentArtworkIndex > 0) {
      setCurrentArtworkIndex(currentArtworkIndex - 1);
    } else if (currentExhibitionIndex > 0) {
      setCurrentExhibitionIndex(currentExhibitionIndex - 1);
      const prevExhibition = mockExhibitions[currentExhibitionIndex - 1];
      const prevArtworks = mockArtworks.filter(a => 
        prevExhibition.artworkIds.includes(a.id)
      );
      setCurrentArtworkIndex(prevArtworks.length - 1);
    }
  };

  const selectExhibition = (index: number) => {
    setCurrentExhibitionIndex(index);
    setCurrentArtworkIndex(0);
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch (error) {
      // Fullscreen API might be blocked by permissions policy or browser settings
      console.log('Fullscreen is not available in this environment');
      // You can optionally show a toast notification here
    }
  };

  const hasNext = currentArtworkIndex < exhibitionArtworks.length - 1 || 
                  currentExhibitionIndex < mockExhibitions.length - 1;
  const hasPrev = currentArtworkIndex > 0 || currentExhibitionIndex > 0;

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Exhibition Selector */}
      <div className="bg-gray-900 border-b border-gray-800">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <h1 className="text-xl">Virtual Tour</h1>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowInfo(!showInfo)}
                className="text-white hover:bg-gray-800"
              >
                <Info className="h-4 w-4 mr-2" />
                {showInfo ? 'Hide' : 'Show'} Info
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setAudioEnabled(!audioEnabled)}
                className="text-white hover:bg-gray-800"
              >
                {audioEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleFullscreen}
                className="text-white hover:bg-gray-800"
              >
                <Maximize className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {mockExhibitions.map((exhibition, index) => (
              <button
                key={exhibition.id}
                onClick={() => selectExhibition(index)}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition ${
                  index === currentExhibitionIndex
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {exhibition.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Viewer */}
      <div className="relative h-[calc(100vh-180px)]">
        <AnimatePresence mode="wait">
          {currentArtwork && (
            <motion.div
              key={`${currentExhibitionIndex}-${currentArtworkIndex}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 flex items-center justify-center p-4"
            >
              <ImageWithFallback
                src={currentArtwork.image}
                alt={currentArtwork.title}
                className="max-w-full max-h-full object-contain"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Arrows */}
        <div className="absolute inset-0 flex items-center justify-between px-4 pointer-events-none">
          <Button
            onClick={goToPreviousArtwork}
            disabled={!hasPrev}
            className="pointer-events-auto bg-black/50 hover:bg-black/70 text-white border-0"
            size="lg"
          >
            <ChevronLeft className="h-8 w-8" />
          </Button>
          <Button
            onClick={goToNextArtwork}
            disabled={!hasNext}
            className="pointer-events-auto bg-black/50 hover:bg-black/70 text-white border-0"
            size="lg"
          >
            <ChevronRight className="h-8 w-8" />
          </Button>
        </div>

        {/* Info Overlay */}
        <AnimatePresence>
          {showInfo && currentArtwork && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-full max-w-2xl px-4"
            >
              <Card className="bg-black/80 backdrop-blur-lg border-gray-700 text-white">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h2 className="text-2xl mb-1">{currentArtwork.title}</h2>
                      <p className="text-gray-300">{currentArtwork.artist}, {currentArtwork.year}</p>
                    </div>
                    <Badge variant="outline" className="border-white text-white">
                      {currentArtworkIndex + 1} / {exhibitionArtworks.length}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-300 mb-3">{currentArtwork.description}</p>
                  <div className="text-xs text-gray-400">
                    {currentArtwork.medium} • {currentArtwork.dimensions}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Thumbnail Strip */}
      <div className="bg-gray-900 border-t border-gray-800">
        <div className="container mx-auto px-4 py-4">
          <div className="flex gap-3 overflow-x-auto">
            {exhibitionArtworks.map((artwork, index) => (
              <button
                key={artwork.id}
                onClick={() => setCurrentArtworkIndex(index)}
                className={`flex-shrink-0 w-20 h-20 rounded overflow-hidden transition ${
                  index === currentArtworkIndex
                    ? 'ring-2 ring-blue-500'
                    : 'opacity-60 hover:opacity-100'
                }`}
              >
                <ImageWithFallback
                  src={artwork.image}
                  alt={artwork.title}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Audio Tour Info */}
      {audioEnabled && (
        <div className="fixed top-24 right-4 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2">
          <Volume2 className="h-4 w-4 animate-pulse" />
          <span className="text-sm">Audio guide playing</span>
        </div>
      )}
    </div>
  );
}