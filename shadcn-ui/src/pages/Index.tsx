import { useState, useEffect } from 'react';
import { ShoppingCart, ExternalLink, Plus, Minus, Trash2, Home, BarChart3, Heart, Grid3X3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';

interface Game {
  id: number;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  steamUrl: string;
  genre: string;
  rating: string;
}

interface CartItem extends Game {
  quantity: number;
}

const games: Game[] = [
  {
    id: 1,
    title: "Cyberpunk 2077",
    description: "An open-world, action-adventure RPG set in the futuristic Night City.",
    price: 29.99,
    originalPrice: 59.99,
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop",
    steamUrl: "https://store.steampowered.com/app/1091500/Cyberpunk_2077/",
    genre: "RPG",
    rating: "M"
  },
  {
    id: 2,
    title: "The Witcher 3: Wild Hunt",
    description: "Story-driven open world RPG set in a visually stunning fantasy universe.",
    price: 19.99,
    originalPrice: 39.99,
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=300&fit=crop",
    steamUrl: "https://store.steampowered.com/app/292030/The_Witcher_3_Wild_Hunt/",
    genre: "RPG",
    rating: "M"
  },
  {
    id: 3,
    title: "Red Dead Redemption 2",
    description: "Epic tale of life in America's unforgiving heartland in 1899.",
    price: 39.99,
    originalPrice: 59.99,
    image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=400&h=300&fit=crop",
    steamUrl: "https://store.steampowered.com/app/1174180/Red_Dead_Redemption_2/",
    genre: "Action",
    rating: "M"
  },
  {
    id: 4,
    title: "Elden Ring",
    description: "A fantasy action-RPG adventure set within a world created by Hidetaka Miyazaki.",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=300&fit=crop",
    steamUrl: "https://store.steampowered.com/app/1245620/ELDEN_RING/",
    genre: "Action RPG",
    rating: "M"
  },
  {
    id: 5,
    title: "Baldur's Gate 3",
    description: "Gather your party and return to the Forgotten Realms in a tale of fellowship.",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
    steamUrl: "https://store.steampowered.com/app/1086940/Baldurs_Gate_3/",
    genre: "RPG",
    rating: "M"
  },
  {
    id: 6,
    title: "Hades",
    description: "Defy the god of the dead as you hack and slash out of the Underworld.",
    price: 14.99,
    originalPrice: 24.99,
    image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400&h=300&fit=crop",
    steamUrl: "https://store.steampowered.com/app/1145360/Hades/",
    genre: "Action",
    rating: "T"
  }
];

export default function Index() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load cart from localStorage on component mount
  useEffect(() => {
    const savedCart = localStorage.getItem('gameCart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem('gameCart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (game: Game) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === game.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === game.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...game, quantity: 1 }];
      }
    });
    toast.success(`${game.title} added to cart!`);
  };

  const removeFromCart = (gameId: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== gameId));
    toast.info('Item removed from cart');
  };

  const updateQuantity = (gameId: number, newQuantity: number) => {
    if (newQuantity === 0) {
      removeFromCart(gameId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === gameId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const purchaseOnSteam = (steamUrl: string) => {
    window.open(steamUrl, '_blank');
    toast.success('Redirecting to Steam...');
  };

  const purchaseAllOnSteam = () => {
    if (cart.length === 0) {
      toast.error('Your cart is empty!');
      return;
    }
    
    cart.forEach(item => {
      setTimeout(() => {
        window.open(item.steamUrl, '_blank');
      }, 100);
    });
    toast.success(`Opening ${cart.length} Steam pages for purchase!`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-purple-500/20">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex flex-col">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                GameHub
              </h1>
              <p className="text-gray-400 text-sm">Your Gaming Destination</p>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link to="/" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
                <Home className="h-4 w-4" />
                Home
              </Link>
              <Link to="/categories" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
                <Grid3X3 className="h-4 w-4" />
                Categories
              </Link>
              <Link to="/statistics" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
                <BarChart3 className="h-4 w-4" />
                Statistics
              </Link>
              <Link to="/favorites" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
                <Heart className="h-4 w-4" />
                Favorites
              </Link>
            </nav>
          </div>
          
          <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="lg" className="relative">
                <ShoppingCart className="h-5 w-5 mr-2" />
                Cart
                {getTotalItems() > 0 && (
                  <Badge className="absolute -top-2 -right-2 bg-purple-600">
                    {getTotalItems()}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-lg">
              <SheetHeader>
                <SheetTitle>Shopping Cart</SheetTitle>
                <SheetDescription>
                  {cart.length === 0 ? 'Your cart is empty' : `${getTotalItems()} items in cart`}
                </SheetDescription>
              </SheetHeader>
              
              <div className="mt-8 space-y-4">
                {cart.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">No games in cart yet!</p>
                ) : (
                  <>
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                        <img 
                          src={item.image} 
                          alt={item.title}
                          className="w-16 h-12 object-cover rounded"
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold text-sm">{item.title}</h4>
                          <p className="text-purple-600 font-bold">${item.price}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center">{item.quantity}</span>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => removeFromCart(item.id)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                    
                    <Separator />
                    
                    <div className="space-y-4">
                      <div className="flex justify-between items-center font-bold text-lg">
                        <span>Total:</span>
                        <span className="text-purple-600">${getTotalPrice().toFixed(2)}</span>
                      </div>
                      
                      <Button 
                        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                        size="lg"
                        onClick={purchaseAllOnSteam}
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Purchase All on Steam
                      </Button>
                    </div>
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Featured Games</h2>
          <p className="text-gray-300 text-lg">Discover amazing games and add them to your cart</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {games.map((game) => (
            <Card key={game.id} className="bg-black/40 backdrop-blur-sm border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 hover:transform hover:scale-105">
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
                  <div className="flex gap-2">
                    <Badge variant="secondary">{game.genre}</Badge>
                    <Badge variant="outline">{game.rating}</Badge>
                  </div>
                </div>
                <CardDescription className="text-gray-300 mb-4">
                  {game.description}
                </CardDescription>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-purple-400">${game.price}</span>
                  {game.originalPrice && (
                    <span className="text-lg text-gray-500 line-through">${game.originalPrice}</span>
                  )}
                </div>
              </CardContent>
              <CardFooter className="p-6 pt-0 flex gap-2">
                <Button 
                  className="flex-1 bg-purple-600 hover:bg-purple-700"
                  onClick={() => addToCart(game)}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add to Cart
                </Button>
                <Button 
                  variant="outline" 
                  size="icon"
                  onClick={() => purchaseOnSteam(game.steamUrl)}
                >
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black/60 border-t border-purple-500/20 mt-16">
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-gray-400">
            © 2024 GameHub. Built with React, TypeScript, and Shadcn/UI
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Steam integration for seamless game purchases
          </p>
        </div>
      </footer>
    </div>
  );
}