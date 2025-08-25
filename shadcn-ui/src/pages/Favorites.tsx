import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Heart, Search, Filter, ExternalLink, Trash2, Star } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

interface FavoriteGame {
  id: number;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  steamUrl: string;
  genre: string;
  rating: string;
  userRating?: number;
  dateAdded: string;
  hoursPlayed?: number;
}

export default function Favorites() {
  const [favorites, setFavorites] = useState<FavoriteGame[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('dateAdded');
  const [filterGenre, setFilterGenre] = useState('all');

  // Load favorites from localStorage on component mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem('gameFavorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    } else {
      // Sample data if no favorites exist
      const sampleFavorites: FavoriteGame[] = [
        {
          id: 1,
          title: "The Witcher 3: Wild Hunt",
          description: "Story-driven open world RPG set in a visually stunning fantasy universe.",
          price: 19.99,
          originalPrice: 39.99,
          image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=300&fit=crop",
          steamUrl: "https://store.steampowered.com/app/292030/The_Witcher_3_Wild_Hunt/",
          genre: "RPG",
          rating: "M",
          userRating: 5,
          dateAdded: "2024-01-15",
          hoursPlayed: 127
        },
        {
          id: 2,
          title: "Cyberpunk 2077",
          description: "An open-world, action-adventure RPG set in the futuristic Night City.",
          price: 29.99,
          originalPrice: 59.99,
          image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop",
          steamUrl: "https://store.steampowered.com/app/1091500/Cyberpunk_2077/",
          genre: "RPG",
          rating: "M",
          userRating: 4,
          dateAdded: "2024-02-03",
          hoursPlayed: 89
        },
        {
          id: 3,
          title: "Hades",
          description: "Defy the god of the dead as you hack and slash out of the Underworld.",
          price: 14.99,
          originalPrice: 24.99,
          image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400&h=300&fit=crop",
          steamUrl: "https://store.steampowered.com/app/1145360/Hades/",
          genre: "Action",
          rating: "T",
          userRating: 5,
          dateAdded: "2024-01-28",
          hoursPlayed: 156
        }
      ];
      setFavorites(sampleFavorites);
      localStorage.setItem('gameFavorites', JSON.stringify(sampleFavorites));
    }
  }, []);

  const removeFromFavorites = (gameId: number) => {
    const updatedFavorites = favorites.filter(game => game.id !== gameId);
    setFavorites(updatedFavorites);
    localStorage.setItem('gameFavorites', JSON.stringify(updatedFavorites));
    toast.success('Removed from favorites');
  };

  const updateUserRating = (gameId: number, rating: number) => {
    const updatedFavorites = favorites.map(game =>
      game.id === gameId ? { ...game, userRating: rating } : game
    );
    setFavorites(updatedFavorites);
    localStorage.setItem('gameFavorites', JSON.stringify(updatedFavorites));
    toast.success('Rating updated');
  };

  const purchaseOnSteam = (steamUrl: string) => {
    window.open(steamUrl, '_blank');
    toast.success('Redirecting to Steam...');
  };

  const filteredFavorites = favorites
    .filter(game => {
      const matchesSearch = game.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          game.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesGenre = filterGenre === 'all' || game.genre.toLowerCase() === filterGenre.toLowerCase();
      return matchesSearch && matchesGenre;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'dateAdded':
          return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
        case 'rating':
          return (b.userRating || 0) - (a.userRating || 0);
        case 'hoursPlayed':
          return (b.hoursPlayed || 0) - (a.hoursPlayed || 0);
        default:
          return 0;
      }
    });

  const genres = [...new Set(favorites.map(game => game.genre))];
  const totalHours = favorites.reduce((sum, game) => sum + (game.hoursPlayed || 0), 0);
  const avgRating = favorites.reduce((sum, game) => sum + (game.userRating || 0), 0) / favorites.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4 flex items-center justify-center gap-3">
            <Heart className="h-10 w-10 text-red-500" />
            Your Favorite Games
          </h1>
          <p className="text-gray-300 text-lg">
            {favorites.length} games • {totalHours} hours played • {avgRating.toFixed(1)} avg rating
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-black/40 backdrop-blur-sm border-purple-500/20">
            <CardHeader className="text-center">
              <CardTitle className="text-white">Total Games</CardTitle>
              <div className="text-3xl font-bold text-purple-400">{favorites.length}</div>
            </CardHeader>
          </Card>
          <Card className="bg-black/40 backdrop-blur-sm border-purple-500/20">
            <CardHeader className="text-center">
              <CardTitle className="text-white">Hours Played</CardTitle>
              <div className="text-3xl font-bold text-blue-400">{totalHours}</div>
            </CardHeader>
          </Card>
          <Card className="bg-black/40 backdrop-blur-sm border-purple-500/20">
            <CardHeader className="text-center">
              <CardTitle className="text-white">Avg Rating</CardTitle>
              <div className="text-3xl font-bold text-yellow-400">{avgRating.toFixed(1)}/5</div>
            </CardHeader>
          </Card>
        </div>

        {favorites.length === 0 ? (
          <Card className="bg-black/40 backdrop-blur-sm border-purple-500/20">
            <CardContent className="text-center py-16">
              <Heart className="h-16 w-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">No favorites yet</h3>
              <p className="text-gray-400 mb-6">Start exploring games and add them to your favorites!</p>
              <Button className="bg-purple-600 hover:bg-purple-700">
                Explore Games
              </Button>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Search and Filters */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search your favorites..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-black/40 border-purple-500/20 text-white"
                />
              </div>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full md:w-48 bg-black/40 border-purple-500/20 text-white">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dateAdded">Date Added</SelectItem>
                  <SelectItem value="title">Title</SelectItem>
                  <SelectItem value="rating">Your Rating</SelectItem>
                  <SelectItem value="hoursPlayed">Hours Played</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterGenre} onValueChange={setFilterGenre}>
                <SelectTrigger className="w-full md:w-48 bg-black/40 border-purple-500/20 text-white">
                  <SelectValue placeholder="Filter by genre" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Genres</SelectItem>
                  {genres.map(genre => (
                    <SelectItem key={genre} value={genre}>{genre}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Games Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredFavorites.map((game) => (
                <Card key={game.id} className="bg-black/40 backdrop-blur-sm border-purple-500/20 hover:border-purple-500/40 transition-all duration-300">
                  <CardHeader className="p-0">
                    <img 
                      src={game.image} 
                      alt={game.title}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <CardTitle className="text-white text-xl">{game.title}</CardTitle>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFromFavorites(game.id)}
                        className="text-red-500 hover:text-red-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex gap-2 mb-3">
                      <Badge variant="secondary">{game.genre}</Badge>
                      <Badge variant="outline">{game.rating}</Badge>
                      {game.hoursPlayed && (
                        <Badge variant="outline">{game.hoursPlayed}h played</Badge>
                      )}
                    </div>
                    <CardDescription className="text-gray-300 mb-4">
                      {game.description}
                    </CardDescription>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-purple-400">${game.price}</span>
                        {game.originalPrice && (
                          <span className="text-lg text-gray-500 line-through">${game.originalPrice}</span>
                        )}
                      </div>
                      {game.userRating && (
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              onClick={() => updateUserRating(game.id, star)}
                              className="text-yellow-400 hover:text-yellow-300"
                            >
                              <Star 
                                className={`h-4 w-4 ${star <= game.userRating! ? 'fill-current' : ''}`} 
                              />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="text-xs text-gray-400 mb-4">
                      Added: {new Date(game.dateAdded).toLocaleDateString()}
                    </div>
                  </CardContent>
                  <CardFooter className="p-6 pt-0">
                    <Button 
                      className="w-full bg-purple-600 hover:bg-purple-700"
                      onClick={() => purchaseOnSteam(game.steamUrl)}
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Buy on Steam
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>

            {filteredFavorites.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-400 text-lg">No games found matching your search criteria.</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}