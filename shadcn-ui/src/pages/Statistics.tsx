import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart3, TrendingUp, Users, GamepadIcon, Trophy, Clock, Star, Download } from 'lucide-react';

const platformStats = [
  { name: 'Steam', users: 132000000, games: 50000, color: 'bg-blue-500' },
  { name: 'Epic Games', users: 68000000, games: 800, color: 'bg-gray-600' },
  { name: 'GOG', users: 25000000, games: 4000, color: 'bg-purple-500' },
  { name: 'Origin', users: 45000000, games: 1200, color: 'bg-orange-500' }
];

const genrePopularity = [
  { genre: 'Action', percentage: 85, games: 15600, avgRating: 4.2 },
  { genre: 'RPG', percentage: 78, games: 8900, avgRating: 4.5 },
  { genre: 'Strategy', percentage: 65, games: 6700, avgRating: 4.1 },
  { genre: 'Simulation', percentage: 58, games: 4500, avgRating: 4.0 },
  { genre: 'Adventure', percentage: 72, games: 7800, avgRating: 4.3 },
  { genre: 'Racing', percentage: 45, games: 3400, avgRating: 3.9 },
  { genre: 'Sports', percentage: 52, games: 5200, avgRating: 3.8 },
  { genre: 'Horror', percentage: 38, games: 2800, avgRating: 4.1 }
];

const monthlyStats = [
  { month: 'Jan', newGames: 450, activeUsers: 28000000 },
  { month: 'Feb', newGames: 420, activeUsers: 29500000 },
  { month: 'Mar', newGames: 510, activeUsers: 31200000 },
  { month: 'Apr', newGames: 580, activeUsers: 32800000 },
  { month: 'May', newGames: 640, activeUsers: 34100000 },
  { month: 'Jun', newGames: 720, activeUsers: 35600000 }
];

export default function Statistics() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Gaming Statistics</h1>
          <p className="text-gray-300 text-lg">Insights into the gaming industry and player behavior</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-black/40 backdrop-blur-sm border-purple-500/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Total Games</CardTitle>
              <GamepadIcon className="h-4 w-4 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">50,000+</div>
              <p className="text-xs text-gray-400">
                <TrendingUp className="inline h-3 w-3 mr-1" />
                +12% from last month
              </p>
            </CardContent>
          </Card>

          <Card className="bg-black/40 backdrop-blur-sm border-purple-500/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Active Players</CardTitle>
              <Users className="h-4 w-4 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">35.6M</div>
              <p className="text-xs text-gray-400">
                <TrendingUp className="inline h-3 w-3 mr-1" />
                +8% from last month
              </p>
            </CardContent>
          </Card>

          <Card className="bg-black/40 backdrop-blur-sm border-purple-500/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Avg Rating</CardTitle>
              <Star className="h-4 w-4 text-yellow-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">4.2/5</div>
              <p className="text-xs text-gray-400">
                Based on 2.3M reviews
              </p>
            </CardContent>
          </Card>

          <Card className="bg-black/40 backdrop-blur-sm border-purple-500/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Downloads</CardTitle>
              <Download className="h-4 w-4 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">1.2B</div>
              <p className="text-xs text-gray-400">
                Total game downloads
              </p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="genres" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-black/40">
            <TabsTrigger value="genres">Genre Popularity</TabsTrigger>
            <TabsTrigger value="platforms">Platform Stats</TabsTrigger>
            <TabsTrigger value="trends">Monthly Trends</TabsTrigger>
          </TabsList>

          <TabsContent value="genres" className="space-y-6">
            <Card className="bg-black/40 backdrop-blur-sm border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-white">Genre Popularity & Ratings</CardTitle>
                <CardDescription className="text-gray-400">
                  Most popular game genres based on player engagement
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {genrePopularity.map((genre) => (
                  <div key={genre.genre} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <span className="text-white font-medium">{genre.genre}</span>
                        <Badge variant="secondary">{genre.games.toLocaleString()} games</Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <Star className="h-4 w-4 text-yellow-400" />
                        <span className="text-gray-300">{genre.avgRating}</span>
                      </div>
                    </div>
                    <Progress value={genre.percentage} className="h-2" />
                    <p className="text-xs text-gray-400">{genre.percentage}% player engagement</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="platforms" className="space-y-6">
            <Card className="bg-black/40 backdrop-blur-sm border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-white">Gaming Platform Statistics</CardTitle>
                <CardDescription className="text-gray-400">
                  User base and game library across major platforms
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {platformStats.map((platform) => (
                  <div key={platform.name} className="flex items-center space-x-4">
                    <div className={`w-4 h-4 rounded ${platform.color}`} />
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-white font-medium">{platform.name}</span>
                        <span className="text-gray-300">{platform.users.toLocaleString()} users</span>
                      </div>
                      <div className="flex justify-between items-center text-sm text-gray-400">
                        <span>{platform.games.toLocaleString()} games available</span>
                        <Badge variant="outline">{((platform.users / 270000000) * 100).toFixed(1)}% market share</Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="trends" className="space-y-6">
            <Card className="bg-black/40 backdrop-blur-sm border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-white">Monthly Gaming Trends</CardTitle>
                <CardDescription className="text-gray-400">
                  New game releases and active user growth over time
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {monthlyStats.map((stat, index) => (
                  <div key={stat.month} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-white font-medium">{stat.month} 2024</span>
                      <div className="text-right">
                        <div className="text-purple-400">{stat.newGames} new games</div>
                        <div className="text-blue-400 text-sm">{(stat.activeUsers / 1000000).toFixed(1)}M active users</div>
                      </div>
                    </div>
                    <Progress 
                      value={(stat.newGames / 800) * 100} 
                      className="h-2"
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Gaming Hours & Achievement Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          <Card className="bg-black/40 backdrop-blur-sm border-purple-500/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Clock className="h-5 w-5 text-purple-400" />
                Average Gaming Hours
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Daily average</span>
                <span className="text-white font-bold">2.5 hours</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Weekly average</span>
                <span className="text-white font-bold">17.5 hours</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Monthly average</span>
                <span className="text-white font-bold">75 hours</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-black/40 backdrop-blur-sm border-purple-500/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Trophy className="h-5 w-5 text-yellow-400" />
                Achievement Stats
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Total achievements</span>
                <span className="text-white font-bold">2.1M</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Rare achievements</span>
                <span className="text-white font-bold">156K</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Completion rate</span>
                <span className="text-white font-bold">23.4%</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}