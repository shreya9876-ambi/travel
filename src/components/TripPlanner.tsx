import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CalendarDays, Plus, Trash2, X, MapPin, Hotel, Bus, Car, 
  FileText, ChevronRight, Edit2, Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useNavigate } from 'react-router-dom';
import { Trip } from '@/types';

const TripPlanner: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [trips, setTrips] = useState<Trip[]>(() => {
    const saved = localStorage.getItem('trips');
    return saved ? JSON.parse(saved) : [];
  });
  const [isAddingTrip, setIsAddingTrip] = useState(false);
  const [editingTripId, setEditingTripId] = useState<string | null>(null);
  const [newTrip, setNewTrip] = useState<Omit<Trip, 'id' | 'createdAt'>>({
    name: '',
    destination: '',
    startDate: '',
    endDate: '',
    notes: ''
  });

  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem('trips', JSON.stringify(trips));
  }, [trips]);

  const resetForm = () => {
    setNewTrip({
      name: '',
      destination: '',
      startDate: '',
      endDate: '',
      notes: ''
    });
    setIsAddingTrip(false);
    setEditingTripId(null);
  };

  const handleAddTrip = () => {
    if (!newTrip.name || !newTrip.destination || !newTrip.startDate || !newTrip.endDate) {
      return;
    }

    const trip: Trip = {
      ...newTrip,
      id: `trip_${Date.now()}`,
      createdAt: new Date().toISOString()
    };

    setTrips(prev => [trip, ...prev]);
    resetForm();
  };

  const handleEditTrip = (trip: Trip) => {
    setNewTrip({
      name: trip.name,
      destination: trip.destination,
      startDate: trip.startDate,
      endDate: trip.endDate,
      notes: trip.notes
    });
    setEditingTripId(trip.id);
    setIsAddingTrip(true);
  };

  const handleUpdateTrip = () => {
    if (!editingTripId || !newTrip.name || !newTrip.destination) return;

    setTrips(prev => prev.map(trip => 
      trip.id === editingTripId 
        ? { ...trip, ...newTrip }
        : trip
    ));
    resetForm();
  };

  const handleDeleteTrip = (id: string) => {
    setTrips(prev => prev.filter(trip => trip.id !== id));
  };

  const navigateWithTrip = (path: string, trip: Trip) => {
    setIsOpen(false);
    navigate(path, { state: { trip } });
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getDaysUntilTrip = (startDate: string) => {
    const start = new Date(startDate);
    const now = new Date();
    const diff = Math.ceil((start.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    if (diff < 0) return 'Past';
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Tomorrow';
    return `${diff} days`;
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative"
        >
          <CalendarDays className="h-5 w-5" />
          {trips.length > 0 && (
            <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center bg-accent text-accent-foreground text-xs">
              {trips.length}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      
      <SheetContent className="w-full sm:max-w-md overflow-y-auto">
        <SheetHeader className="pb-4">
          <SheetTitle className="flex items-center gap-2 text-xl">
            <CalendarDays className="h-5 w-5 text-primary" />
            Trip Planner
          </SheetTitle>
        </SheetHeader>

        <div className="space-y-4">
          {/* Add/Edit Trip Form */}
          <AnimatePresence mode="wait">
            {isAddingTrip ? (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-3 p-4 bg-secondary/30 rounded-xl border border-border"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-foreground">
                    {editingTripId ? 'Edit Trip' : 'New Trip'}
                  </h3>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={resetForm}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                <Input
                  placeholder="Trip name"
                  value={newTrip.name}
                  onChange={(e) => setNewTrip(prev => ({ ...prev, name: e.target.value }))}
                  className="bg-background"
                />

                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Destination"
                    value={newTrip.destination}
                    onChange={(e) => setNewTrip(prev => ({ ...prev, destination: e.target.value }))}
                    className="pl-10 bg-background"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">Start Date</label>
                    <Input
                      type="date"
                      value={newTrip.startDate}
                      onChange={(e) => setNewTrip(prev => ({ ...prev, startDate: e.target.value }))}
                      className="bg-background"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">End Date</label>
                    <Input
                      type="date"
                      value={newTrip.endDate}
                      onChange={(e) => setNewTrip(prev => ({ ...prev, endDate: e.target.value }))}
                      className="bg-background"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Notes</label>
                  <Textarea
                    placeholder="Add notes for your trip..."
                    value={newTrip.notes}
                    onChange={(e) => setNewTrip(prev => ({ ...prev, notes: e.target.value }))}
                    className="bg-background min-h-[80px] resize-none"
                  />
                </div>

                <Button
                  onClick={editingTripId ? handleUpdateTrip : handleAddTrip}
                  className="w-full"
                  variant="hero"
                  disabled={!newTrip.name || !newTrip.destination || !newTrip.startDate || !newTrip.endDate}
                >
                  <Check className="h-4 w-4 mr-2" />
                  {editingTripId ? 'Update Trip' : 'Save Trip'}
                </Button>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Button
                  onClick={() => setIsAddingTrip(true)}
                  variant="outline"
                  className="w-full border-dashed border-2"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Trip
                </Button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Saved Trips List */}
          <div className="space-y-3">
            {trips.length === 0 && !isAddingTrip && (
              <div className="text-center py-8 text-muted-foreground">
                <CalendarDays className="h-12 w-12 mx-auto mb-3 opacity-30" />
                <p className="text-sm">No trips planned yet</p>
                <p className="text-xs mt-1">Start planning your next adventure!</p>
              </div>
            )}

            <AnimatePresence>
              {trips.map((trip, index) => (
                <motion.div
                  key={trip.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ delay: index * 0.05 }}
                  className="p-4 bg-card rounded-xl border border-border shadow-soft hover:shadow-card transition-all"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-foreground truncate">{trip.name}</h4>
                        <Badge variant="secondary" className="text-xs shrink-0">
                          {getDaysUntilTrip(trip.startDate)}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                        <MapPin className="h-3 w-3" />
                        {trip.destination}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {formatDate(trip.startDate)} - {formatDate(trip.endDate)}
                      </p>
                      {trip.notes && (
                        <p className="text-xs text-muted-foreground mt-2 flex items-start gap-1">
                          <FileText className="h-3 w-3 mt-0.5 shrink-0" />
                          <span className="line-clamp-2">{trip.notes}</span>
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => handleEditTrip(trip)}
                      >
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive hover:text-destructive"
                        onClick={() => handleDeleteTrip(trip.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Quick Links */}
                  <div className="mt-3 pt-3 border-t border-border">
                    <p className="text-xs text-muted-foreground mb-2">Quick search for {trip.destination}:</p>
                    <div className="flex gap-2">
                      <Button
                        variant="secondary"
                        size="sm"
                        className="flex-1 h-8 text-xs"
                        onClick={() => navigateWithTrip('/hotels', trip)}
                      >
                        <Hotel className="h-3 w-3 mr-1" />
                        Hotels
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        className="flex-1 h-8 text-xs"
                        onClick={() => navigateWithTrip('/buses', trip)}
                      >
                        <Bus className="h-3 w-3 mr-1" />
                        Buses
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        className="flex-1 h-8 text-xs"
                        onClick={() => navigateWithTrip('/cabs', trip)}
                      >
                        <Car className="h-3 w-3 mr-1" />
                        Cabs
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default TripPlanner;
