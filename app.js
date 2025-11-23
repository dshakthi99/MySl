class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Something went wrong</h1>
            <p className="text-gray-600 mb-4">We're sorry, but something unexpected happened.</p>
            <button onClick={() => window.location.reload()} className="px-6 py-2 bg-blue-600 text-white rounded-lg">
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  try {
    const [selectedLocations, setSelectedLocations] = React.useState(Array(9).fill(''));
    const [hotelNames, setHotelNames] = React.useState(Array(9).fill(''));
    const [guestName, setGuestName] = React.useState('');
    const [travelDates, setTravelDates] = React.useState('');
    const [travelers, setTravelers] = React.useState('');
    const [showPreview, setShowPreview] = React.useState(false);

    const handleGenerate = () => {
      const validLocations = selectedLocations.filter(loc => loc !== '');
      if (validLocations.length === 0) {
        alert('Please select at least one location');
        return;
      }
      setShowPreview(true);
      setTimeout(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }), 100);
    };

    const handlePrint = () => {
      window.print();
    };

    return (
      <div className="min-h-screen pb-20" data-name="app" data-file="app.js">
        <div className="no-print">
          <Header />
          <FormSection 
            selectedLocations={selectedLocations}
            setSelectedLocations={setSelectedLocations}
            hotelNames={hotelNames}
            setHotelNames={setHotelNames}
            guestName={guestName}
            setGuestName={setGuestName}
            travelDates={travelDates}
            setTravelDates={setTravelDates}
            travelers={travelers}
            setTravelers={setTravelers}
            onGenerate={handleGenerate}
          />
        </div>
        
        {showPreview && (
          <ItineraryPreview 
            selectedLocations={selectedLocations}
            hotelNames={hotelNames}
            guestName={guestName}
            travelDates={travelDates}
            travelers={travelers}
            onPrint={handlePrint}
          />
        )}
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);