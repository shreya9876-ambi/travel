import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, MapPin } from 'lucide-react';
import Header from '@/components/Header';
import VoiceAssistant from '@/components/VoiceAssistant';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { mockCabs } from '@/data/mockData';
import { useCart } from '@/contexts/AppContext';
import { useToast } from '@/hooks/use-toast';

const CabsPage: React.FC = () => {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [distance] = useState(15); // Mock distance

  const handleBook = (cab: typeof mockCabs[0]) => {
    if (!pickup || !dropoff) { toast({ title: 'Enter locations', variant: 'destructive' }); return; }
    const fare = cab.baseFare + cab.perKm * distance;
    addToCart({
      id: `${cab.id}-${Date.now()}`,
      type: 'cab',
      itemId: cab.id,
      itemName: `${cab.vehicleType} Cab`,
      details: { pickup, dropoff },
      price: fare
    });
    toast({ title: 'Cab booked!', description: `Estimated fare: ₹${fare}` });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 pt-24 pb-16">
        <h1 className="text-3xl font-bold mb-6">Book a Cab</h1>
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div>
            <label className="text-sm text-muted-foreground mb-1 block">Pickup</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-success" />
              <Input value={pickup} onChange={e => setPickup(e.target.value)} placeholder="Enter pickup location" className="pl-10" />
            </div>
          </div>
          <div>
            <label className="text-sm text-muted-foreground mb-1 block">Drop-off</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-accent" />
              <Input value={dropoff} onChange={e => setDropoff(e.target.value)} placeholder="Enter drop location" className="pl-10" />
            </div>
          </div>
        </div>
        <h2 className="text-xl font-semibold mb-4">Select Vehicle</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {mockCabs.map((cab, i) => (
            <motion.div key={cab.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Card className="p-4 border-0 text-center">
                <img src={cab.image} alt={cab.vehicleType} className="w-full h-32 object-cover rounded-lg mb-3" />
                <h3 className="font-semibold">{cab.vehicleType}</h3>
                <p className="text-sm text-muted-foreground flex items-center justify-center gap-1 mb-2"><Users className="h-3 w-3" />{cab.capacity} seats</p>
                <p className="text-lg font-bold text-primary mb-3">₹{cab.baseFare + cab.perKm * distance}</p>
                <Button onClick={() => handleBook(cab)} className="w-full" size="sm">Book Now</Button>
              </Card>
            </motion.div>
          ))}
        </div>
      </main>
      <VoiceAssistant />
    </div>
  );
};

export default CabsPage;
