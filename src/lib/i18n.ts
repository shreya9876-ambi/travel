import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      nav: {
        home: 'Home',
        hotels: 'Hotels',
        buses: 'Buses',
        cabs: 'Cabs',
        bookings: 'My Bookings',
        login: 'Login',
        logout: 'Logout'
      },
      hero: {
        title: 'Discover Your Next Adventure',
        subtitle: 'Book hotels, buses, and cabs all in one place',
        searchPlaceholder: 'Where do you want to go?'
      },
      search: {
        hotel: 'Hotel',
        bus: 'Bus',
        cab: 'Cab',
        destination: 'Destination',
        origin: 'From',
        checkIn: 'Check-in',
        checkOut: 'Check-out',
        guests: 'Guests',
        date: 'Travel Date',
        search: 'Search',
        findHotels: 'Find Hotels',
        findBuses: 'Find Buses',
        bookCab: 'Book Cab'
      },
      hotel: {
        perNight: 'per night',
        rating: 'rating',
        reviews: 'reviews',
        viewDetails: 'View Details',
        bookNow: 'Book Now',
        selectRoom: 'Select Room',
        amenities: 'Amenities',
        available: 'available'
      },
      bus: {
        departure: 'Departure',
        arrival: 'Arrival',
        duration: 'Duration',
        seats: 'seats',
        selectSeats: 'Select Seats',
        selectedSeats: 'Selected Seats',
        available: 'Available',
        booked: 'Booked',
        selected: 'Selected',
        premium: 'Premium'
      },
      cab: {
        pickup: 'Pickup Location',
        dropoff: 'Drop-off Location',
        estimatedFare: 'Estimated Fare',
        bookRide: 'Book Ride',
        selectVehicle: 'Select Vehicle'
      },
      booking: {
        confirmed: 'Confirmed',
        pending: 'Pending',
        cancelled: 'Cancelled',
        completed: 'Completed',
        cancel: 'Cancel Booking',
        viewInvoice: 'View Invoice',
        noBookings: 'No bookings yet'
      },
      voice: {
        tapToSpeak: 'Tap to speak',
        listening: 'Listening...',
        translating: 'Translating...',
        speakNow: 'Speak now',
        translated: 'Translated'
      },
      common: {
        loading: 'Loading...',
        error: 'Something went wrong',
        retry: 'Retry',
        cancel: 'Cancel',
        confirm: 'Confirm',
        back: 'Back',
        next: 'Next',
        total: 'Total',
        save: 'Save',
        edit: 'Edit',
        delete: 'Delete'
      }
    }
  },
  hi: {
    translation: {
      nav: {
        home: 'होम',
        hotels: 'होटल',
        buses: 'बसें',
        cabs: 'कैब',
        bookings: 'मेरी बुकिंग',
        login: 'लॉगिन',
        logout: 'लॉगआउट'
      },
      hero: {
        title: 'अपना अगला साहसिक कार्य खोजें',
        subtitle: 'एक ही जगह पर होटल, बस और कैब बुक करें',
        searchPlaceholder: 'आप कहाँ जाना चाहते हैं?'
      },
      search: {
        hotel: 'होटल',
        bus: 'बस',
        cab: 'कैब',
        destination: 'गंतव्य',
        origin: 'से',
        checkIn: 'चेक-इन',
        checkOut: 'चेक-आउट',
        guests: 'मेहमान',
        date: 'यात्रा तिथि',
        search: 'खोजें',
        findHotels: 'होटल खोजें',
        findBuses: 'बसें खोजें',
        bookCab: 'कैब बुक करें'
      },
      hotel: {
        perNight: 'प्रति रात',
        rating: 'रेटिंग',
        reviews: 'समीक्षाएं',
        viewDetails: 'विवरण देखें',
        bookNow: 'अभी बुक करें',
        selectRoom: 'कमरा चुनें',
        amenities: 'सुविधाएं',
        available: 'उपलब्ध'
      },
      common: {
        loading: 'लोड हो रहा है...',
        error: 'कुछ गलत हो गया',
        retry: 'पुनः प्रयास करें',
        cancel: 'रद्द करें',
        confirm: 'पुष्टि करें',
        back: 'वापस',
        next: 'अगला',
        total: 'कुल',
        save: 'सहेजें',
        edit: 'संपादित करें',
        delete: 'हटाएं'
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
