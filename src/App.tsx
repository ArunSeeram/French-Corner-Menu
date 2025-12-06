import { useState } from 'react';
import { Menu, ChefHat, Pizza, Flame, Popcorn, Grid, Sandwich, Drumstick, Coffee, IceCream, Package } from 'lucide-react';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import ChefsPicks from './components/ChefsPicks';
import Footer from './components/Footer';
import Navbar from './components/Navbar';

function App() {
  const [activeCategory, setActiveCategory] = useState('pizzas');

  const categories = [
    { id: 'pizzas', name: 'Pizzas', icon: Pizza },
    { id: 'burgers', name: 'Burgers', icon: ChefHat },
    { id: 'sandwiches', name: 'Sandwiches', icon: Sandwich },
    { id: 'sizzlers', name: 'Sizzlers', icon: Flame },
    { id: 'waffles', name: 'Waffles', icon: Grid },
    { id: 'wraps', name: 'Wraps', icon: Sandwich },
    { id: 'snacks', name: 'Snacks', icon:  Popcorn},
    { id: 'chicken', name: 'Crispy Chicken', icon: Drumstick },
    { id: 'mocktails', name: 'Mocktails', icon: Coffee },
    { id: 'milkshakes', name: 'Milkshakes', icon: IceCream },
    { id: 'combos', name: 'Combos', icon: Package },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-yellow-50">
      <Navbar />
      <Hero />
      <ChefsPicks />
      <MenuSection
        categories={categories}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />
      <Footer />
    </div>
  );
}

export default App;
