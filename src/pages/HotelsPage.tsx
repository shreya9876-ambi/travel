import React from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin, Wifi, Dumbbell, UtensilsCrossed } from 'lucide-react';
import Header from '@/components/Header';
import VoiceAssistant from '@/components/VoiceAssistant';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockHotels } from '@/data/mockData';
import { useCart } from '@/contexts/AppContext';
import { useToast } from '@/hooks/use-toast';

const amenityIcons: Record<string, React.ElementType> = {
  wifi: Wifi, gym: Dumbbell, restaurant: UtensilsCrossed
};

const HotelsPage: React.FC = () => {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleBook = (hotel: typeof mockHotels[0], room: typeof mockHotels[0]['rooms'][0]) => {
    addToCart({
      id: `${hotel.id}-${room.roomId}`,
      type: 'hotel',
      itemId: hotel.id,
      itemName: `${hotel.name} - ${room.type}`,
      details: { roomType: room.type, guests: 2 },
      price: room.price
    });
    toast({ title: 'Added to cart', description: `${room.type} at ${hotel.name}` });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 pt-24 pb-16">
        <h1 className="text-3xl font-bold mb-6">Hotels</h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockHotels.map((hotel, i) => (
            <motion.div key={hotel.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Card className="overflow-hidden border-0">
                <div className="relative h-48">
                  <img src={hotel.thumbnails[0]} alt={hotel.name} className="w-full h-full object-cover" />
                  <Badge className="absolute top-3 right-3 bg-card"><Star className="h-3 w-3 mr-1 fill-warning text-warning" />{hotel.rating}</Badge>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg">{hotel.name}</h3>
                  <p className="text-sm text-muted-foreground flex items-center gap-1 mb-2"><MapPin className="h-3 w-3" />{hotel.city}</p>
                  <div className="flex gap-1 mb-3">{hotel.amenities.slice(0,3).map(a => <Badge key={a} variant="secondary" className="text-xs">{a}</Badge>)}</div>
                  <div className="flex justify-between items-center">
                    <div><span className="text-xl font-bold text-primary">₹{hotel.priceFrom.toLocaleString()}</span><span className="text-sm text-muted-foreground">/night</span></div>
                    <Button onClick={() => handleBook(hotel, hotel.rooms[0])} size="sm">Book Now</Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </main>
      <VoiceAssistant />
    </div>
  );
};

export default HotelsPage;
