import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import Header from '@/components/Header';
import VoiceAssistant from '@/components/VoiceAssistant';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useBookings } from '@/contexts/AppContext';

const statusColors = { confirmed: 'bg-success', pending: 'bg-warning', cancelled: 'bg-destructive', completed: 'bg-muted' };

const BookingsPage: React.FC = () => {
  const { bookings, cancelBooking } = useBookings();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 pt-24 pb-16">
        <h1 className="text-3xl font-bold mb-6">My Bookings</h1>
        {bookings.length === 0 ? (
          <Card className="p-8 text-center"><p className="text-muted-foreground">No bookings yet</p></Card>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking, i) => (
              <motion.div key={booking.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <Card className="p-4 border-0">
                  <div className="flex justify-between items-start">
                    <div>
                      <Badge className={`${statusColors[booking.status]} text-white mb-2`}>{booking.status}</Badge>
                      <h3 className="font-semibold text-lg">{booking.itemName}</h3>
                      <p className="text-sm text-muted-foreground flex items-center gap-1"><Calendar className="h-3 w-3" />{new Date(booking.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-primary">₹{booking.totalAmount.toLocaleString()}</p>
                      {booking.status === 'confirmed' && (
                        <Button variant="outline" size="sm" className="mt-2" onClick={() => cancelBooking(booking.id)}>Cancel</Button>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </main>
      <VoiceAssistant />
    </div>
  );
};

export default BookingsPage;
