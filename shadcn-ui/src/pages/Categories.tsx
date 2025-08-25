import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Filter, Grid, List } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const gameCategories = [
  {
    id: 'action',
    name: 'Action',
    description: 'Fast-paced games with combat and challenges',
    count: 156,
    color: 'bg-red-500',
    games: ['Call of Duty', 'Assassin\'s Creed', 'Grand Theft Auto']
  },
  {
    id: 'rpg',
    name: 'RPG',
    description: 'Role-playing games with character development',
    count: 89,
    color: 'bg-purple-500',
    games: ['The Witcher 3', 'Cyberpunk 2077', 'Baldur\'s Gate 3']
  },
  {
    id: 'strategy',
    name: 'Strategy',
    description: 'Tactical and strategic thinking games',
    count: 67,
    color: 'bg-blue-500',
    games: ['Civilization VI', 'Age of Empires', 'Total War']
  },
  {
    id: 'simulation',
    name: 'Simulation',
    description: 'Life and world simulation experiences',
    count: 45,
    color: 'bg-green-500',
    games: ['The Sims', 'Cities: Skylines', 'Euro Truck Simulator']
  },
  {
    id: 'adventure',
    name: 'Adventure',
    description: 'Story-driven exploration games',
    count: 78,
    color: 'bg-yellow-500',
    games: ['Tomb Raider', 'Uncharted', 'Life is Strange']
  },
  {
    id: 'racing',
    name: 'Racing',
    description: 'High-speed racing and driving games',
    count: 34,
    color: 'bg-orange-500',
    games: ['Forza Horizon', 'Need for Speed', 'F1 2024']
  },
  {
    id: 'sports',
    name: 'Sports',
    description: 'Athletic and competitive sports games',
    count: 52,
    color: 'bg-cyan-500',
    games: ['FIFA', 'NBA 2K', 'Madden NFL']
  },
  {
    id: 'horror',
    name: 'Horror',
    description: 'Scary and suspenseful gaming experiences',
    count: 28,
    color: 'bg-gray-800',
    games: ['Resident Evil', 'Silent Hill', 'Dead Space']
  }
];

export default function Categories() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredCategories = gameCategories
    .filter(category =>
      category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      category.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'count') return b.count - a.count;
      return 0;
    });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Game Categories</h1>
          <p className="text-gray-300 text-lg">Explore games by genre and find your perfect match</p>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search categories..."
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
              <SelectItem value="name">Sort by Name</SelectItem>
              <SelectItem value="count">Sort by Game Count</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex gap-2">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'outline'}
              size="icon"
              onClick={() => setViewMode('grid')}
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'outline'}
              size="icon"
              onClick={() => setViewMode('list')}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Categories Grid/List */}
        <div className={viewMode === 'grid' 
          ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
          : 'space-y-4'
        }>
          {filteredCategories.map((category) => (
            <Card 
              key={category.id} 
              className={`bg-black/40 backdrop-blur-sm border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 hover:transform hover:scale-105 ${
                viewMode === 'list' ? 'flex flex-row items-center' : ''
              }`}
            >
              <div className={`${category.color} ${viewMode === 'grid' ? 'h-32 rounded-t-lg' : 'w-16 h-16 rounded-l-lg'}`} />
              <div className="flex-1">
                <CardHeader className={viewMode === 'list' ? 'pb-2' : ''}>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-white text-xl">{category.name}</CardTitle>
                    <Badge variant="secondary">{category.count} games</Badge>
                  </div>
                  <CardDescription className="text-gray-300">
                    {category.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className={viewMode === 'list' ? 'pt-0' : ''}>
                  <div className="mb-4">
                    <p className="text-sm text-gray-400 mb-2">Popular games:</p>
                    <div className="flex flex-wrap gap-1">
                      {category.games.slice(0, 3).map((game, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {game}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Button className="w-full bg-purple-600 hover:bg-purple-700">
                    Explore {category.name}
                  </Button>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>

        {filteredCategories.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No categories found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}