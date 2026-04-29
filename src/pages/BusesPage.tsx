import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Wifi, Wind } from 'lucide-react';
import Header from '@/components/Header';
import VoiceAssistant from '@/components/VoiceAssistant';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockBuses } from '@/data/mockData';
import { useCart } from '@/contexts/AppContext';
import { useToast } from '@/hooks/use-toast';

const BusesPage: React.FC = () => {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [selectedSeats, setSelectedSeats] = useState<Record<string, string[]>>({});

  const toggleSeat = (busId: string, seatId: string) => {
    setSelectedSeats(prev => {
      const current = prev[busId] || [];
      return { ...prev, [busId]: current.includes(seatId) ? current.filter(s => s !== seatId) : [...current, seatId] };
    });
  };

  const handleBook = (bus: typeof mockBuses[0]) => {
    const seats = selectedSeats[bus.id] || [];
    if (seats.length === 0) { toast({ title: 'Select seats', variant: 'destructive' }); return; }
    addToCart({
      id: `${bus.id}-${Date.now()}`,
      type: 'bus',
      itemId: bus.id,
      itemName: `${bus.operator} (${bus.from} → ${bus.to})`,
      details: { seats, departureDate: bus.departure },
      price: bus.price * seats.length
    });
    toast({ title: 'Added to cart', description: `${seats.length} seat(s) booked` });
    setSelectedSeats(prev => ({ ...prev, [bus.id]: [] }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 pt-24 pb-16">
        <h1 className="text-3xl font-bold mb-6">Bus Booking</h1>
        <div className="space-y-6">
          {mockBuses.map((bus, i) => (
            <motion.div key={bus.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Card className="p-4 border-0">
                <div className="flex flex-col md:flex-row justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-lg">{bus.operator}</h3>
                    <p className="text-muted-foreground">{bus.from} → {bus.to}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm">
                      <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{bus.duration}</span>
                      {bus.amenities.includes('wifi') && <Wifi className="h-4 w-4" />}
                      {bus.amenities.includes('ac') && <Wind className="h-4 w-4" />}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-primary">₹{bus.price}</span>
                    <p className="text-sm text-muted-foreground">per seat</p>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-10 gap-1">
                  {bus.seats.slice(0, 20).map(seat => (
                    <button
                      key={seat.id}
                      disabled={!seat.available}
                      onClick={() => toggleSeat(bus.id, seat.id)}
                      className={`h-8 rounded text-xs font-medium transition-all ${
                        !seat.available ? 'bg-muted text-muted-foreground cursor-not-allowed' :
                        (selectedSeats[bus.id] || []).includes(seat.id) ? 'bg-primary text-primary-foreground' :
                        'bg-success/20 text-success hover:bg-success/30'
                      }`}
                    >{seat.id}</button>
                  ))}
                </div>
                <div className="flex justify-between items-center mt-4">
                  <div className="flex gap-2">
                    <Badge variant="secondary">Available</Badge>
                    <Badge className="bg-primary text-primary-foreground">Selected: {(selectedSeats[bus.id] || []).length}</Badge>
                  </div>
                  <Button onClick={() => handleBook(bus)}>Book Seats</Button>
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

export default BusesPage;
