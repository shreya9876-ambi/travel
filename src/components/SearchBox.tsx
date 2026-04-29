import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Hotel, Bus, Car, Search, Calendar, Users, 
  MapPin, ArrowRight 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useSearch } from '@/contexts/AppContext';
import { useTranslation } from 'react-i18next';

const SearchBox: React.FC = () => {
  const { searchState, updateSearch } = useSearch();
  const navigate = useNavigate();
  const { t } = useTranslation();
  
  const [activeTab, setActiveTab] = useState<'hotel' | 'bus' | 'cab'>('hotel');

  const handleSearch = () => {
    updateSearch({ type: activeTab });
    navigate(`/${activeTab}s`);
  };

  const handleTabChange = (value: string) => {
    setActiveTab(value as 'hotel' | 'bus' | 'cab');
    updateSearch({ type: value as 'hotel' | 'bus' | 'cab' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="w-full max-w-4xl mx-auto"
    >
      <div className="bg-card rounded-2xl shadow-elevated p-4 md:p-6">
        <Tabs value={activeTab} onValueChange={handleTabChange}>
          <TabsList className="grid grid-cols-3 mb-6 h-12">
            <TabsTrigger value="hotel" className="flex items-center gap-2 h-full">
              <Hotel className="h-4 w-4" />
              <span className="hidden sm:inline">{t('search.hotel')}</span>
            </TabsTrigger>
            <TabsTrigger value="bus" className="flex items-center gap-2 h-full">
              <Bus className="h-4 w-4" />
              <span className="hidden sm:inline">{t('search.bus')}</span>
            </TabsTrigger>
            <TabsTrigger value="cab" className="flex items-center gap-2 h-full">
              <Car className="h-4 w-4" />
              <span className="hidden sm:inline">{t('search.cab')}</span>
            </TabsTrigger>
          </TabsList>

          {/* Hotel Search */}
          <TabsContent value="hotel" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-1">
                <Label className="text-xs text-muted-foreground mb-1.5 block">
                  {t('search.destination')}
                </Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="e.g. Goa, Mumbai"
                    className="pl-10"
                    value={searchState.destination}
                    onChange={(e) => updateSearch({ destination: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground mb-1.5 block">
                  {t('search.checkIn')}
                </Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="date"
                    className="pl-10"
                    value={searchState.checkIn}
                    onChange={(e) => updateSearch({ checkIn: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground mb-1.5 block">
                  {t('search.checkOut')}
                </Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="date"
                    className="pl-10"
                    value={searchState.checkOut}
                    onChange={(e) => updateSearch({ checkOut: e.target.value })}
                  />
                </div>
              </div>
              <div className="flex items-end">
                <Button
                  onClick={handleSearch}
                  variant="hero"
                  className="w-full"
                  size="lg"
                >
                  <Search className="h-4 w-4" />
                  {t('search.findHotels')}
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* Bus Search */}
          <TabsContent value="bus" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <Label className="text-xs text-muted-foreground mb-1.5 block">
                  {t('search.origin')}
                </Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="e.g. Mumbai"
                    className="pl-10"
                    value={searchState.origin}
                    onChange={(e) => updateSearch({ origin: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground mb-1.5 block">
                  {t('search.destination')}
                </Label>
                <div className="relative">
                  <ArrowRight className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="e.g. Goa"
                    className="pl-10"
                    value={searchState.destination}
                    onChange={(e) => updateSearch({ destination: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground mb-1.5 block">
                  {t('search.date')}
                </Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="date"
                    className="pl-10"
                    value={searchState.date}
                    onChange={(e) => updateSearch({ date: e.target.value })}
                  />
                </div>
              </div>
              <div className="flex items-end">
                <Button
                  onClick={handleSearch}
                  variant="hero"
                  className="w-full"
                  size="lg"
                >
                  <Search className="h-4 w-4" />
                  {t('search.findBuses')}
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* Cab Search */}
          <TabsContent value="cab" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label className="text-xs text-muted-foreground mb-1.5 block">
                  {t('cab.pickup')}
                </Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-success" />
                  <Input
                    placeholder="Enter pickup location"
                    className="pl-10"
                  />
                </div>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground mb-1.5 block">
                  {t('cab.dropoff')}
                </Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-accent" />
                  <Input
                    placeholder="Enter drop location"
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex items-end">
                <Button
                  onClick={handleSearch}
                  variant="hero"
                  className="w-full"
                  size="lg"
                >
                  <Search className="h-4 w-4" />
                  {t('search.bookCab')}
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </motion.div>
  );
};

export default SearchBox;
