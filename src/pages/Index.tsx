import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star, MapPin, Sparkles } from 'lucide-react';
import Header from '@/components/Header';
import SearchBox from '@/components/SearchBox';
import VoiceAssistant from '@/components/VoiceAssistant';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { popularDestinations, mockHotels } from '@/data/mockData';

const Index: React.FC = () => {
  return (
    <div className="min-h-screen gradient-sunset">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-24 md:pt-32 pb-16 px-4">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">
              <Sparkles className="h-3 w-3 mr-1" />
              Your journey begins here
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-4 text-foreground">
              Discover Your Next
              <span className="text-gradient block">Adventure</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Book hotels, buses, and cabs all in one place. Experience seamless travel planning with voice-powered assistance.
            </p>
          </motion.div>
          
          <SearchBox />
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-16 px-4 bg-background">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl font-bold mb-2">Popular Destinations</h2>
            <p className="text-muted-foreground">Explore our most loved travel spots</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {popularDestinations.map((dest, index) => (
              <motion.div
                key={dest.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={`/hotels?destination=${dest.name}`}>
                  <Card className="overflow-hidden group cursor-pointer border-0">
                    <div className="relative h-40">
                      <img
                        src={dest.image}
                        alt={dest.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
                      <div className="absolute bottom-3 left-3 text-white">
                        <h3 className="font-semibold">{dest.name}</h3>
                        <p className="text-xs text-white/80">{dest.hotels} hotels</p>
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Hotels */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h2 className="text-3xl font-bold mb-2">Featured Hotels</h2>
              <p className="text-muted-foreground">Handpicked stays for you</p>
            </div>
            <Link to="/hotels" className="text-primary hover:underline font-medium">
              View all →
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockHotels.slice(0, 3).map((hotel, index) => (
              <motion.div
                key={hotel.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden border-0">
                  <div className="relative h-48">
                    <img
                      src={hotel.thumbnails[0]}
                      alt={hotel.name}
                      className="w-full h-full object-cover"
                    />
                    <Badge className="absolute top-3 right-3 bg-card">
                      <Star className="h-3 w-3 mr-1 fill-warning text-warning" />
                      {hotel.rating}
                    </Badge>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-lg mb-1">{hotel.name}</h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-1 mb-3">
                      <MapPin className="h-3 w-3" /> {hotel.city}
                    </p>
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="text-xl font-bold text-primary">₹{hotel.priceFrom.toLocaleString()}</span>
                        <span className="text-sm text-muted-foreground">/night</span>
                      </div>
                      <Link to={`/hotels/${hotel.id}`}>
                        <button className="text-sm font-medium text-primary hover:underline">
                          View Details
                        </button>
                      </Link>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-8 px-4">
        <div className="container mx-auto text-center text-muted-foreground text-sm">
          <p>© 2025 TravelEase. Your journey, simplified.</p>
        </div>
      </footer>

      <VoiceAssistant />
    </div>
  );
};

export default Index;
