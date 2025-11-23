function FormSection({ selectedLocations, setSelectedLocations, hotelNames, setHotelNames, guestName, setGuestName, travelDates, setTravelDates, travelers, setTravelers, onGenerate }) {
  try {
    const dateInputRef = React.useRef(null);
    const locationKeys = Object.keys(LOCATIONS);
    const [expandedDays, setExpandedDays] = React.useState([]);

    React.useEffect(() => {
      if (dateInputRef.current) {
        flatpickr(dateInputRef.current, {
          mode: 'range',
          dateFormat: 'd/m/Y',
          minDate: 'today',
          onChange: function(selectedDates, dateStr) {
            setTravelDates(dateStr);
          }
        });
      }
    }, []);

    const toggleDay = (index) => {
      setExpandedDays(prev => 
        prev.includes(index) 
          ? prev.filter(i => i !== index)
          : [...prev, index]
      );
    };

    const handleLocationChange = (index, value) => {
      const newLocations = [...selectedLocations];
      newLocations[index] = value;
      setSelectedLocations(newLocations);
    };

    const handleHotelChange = (index, value) => {
      const newHotels = [...hotelNames];
      newHotels[index] = value;
      setHotelNames(newHotels);
    };

    return (
      <div className="max-w-4xl mx-auto px-6 mb-12" data-name="form-section" data-file="components/FormSection.js">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-blue-700 mb-6">📝 Create Your Itinerary</h2>
          
          <div className="space-y-6 mb-8">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Guest Name</label>
              <input 
                type="text" 
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="w-full px-4 py-3 border-2 border-blue-200 rounded-lg focus:border-blue-500 focus:outline-none"
                placeholder="Enter guest name"
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Travel Dates</label>
              <div className="relative">
                <input 
                  ref={dateInputRef}
                  type="text" 
                  value={travelDates}
                  onChange={(e) => setTravelDates(e.target.value)}
                  className="w-full px-4 py-3 pr-12 border-2 border-blue-200 rounded-lg focus:border-blue-500 focus:outline-none"
                  placeholder="Select date range"
                  readOnly
                />
                <div className="icon-calendar absolute right-4 top-1/2 transform -translate-y-1/2 text-xl text-blue-500 pointer-events-none"></div>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Number of Travelers</label>
              <input 
                type="text" 
                value={travelers}
                onChange={(e) => setTravelers(e.target.value)}
                className="w-full px-4 py-3 border-2 border-blue-200 rounded-lg focus:border-blue-500 focus:outline-none"
                placeholder="Enter number"
              />
            </div>
          </div>

          <div className="border-t-2 border-blue-100 pt-8">
            <h3 className="text-xl font-bold text-blue-700 mb-4">Select Locations & Hotels (Day by Day)</h3>
            <div className="space-y-3">
              {[...Array(9)].map((_, index) => (
                <div key={index} className="border-2 border-blue-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => toggleDay(index)}
                    className="w-full px-4 py-3 bg-blue-50 hover:bg-blue-100 transition-colors flex items-center justify-between text-left"
                  >
                    <span className="font-semibold text-blue-700">Day {index + 1}</span>
                    <div className={`icon-${expandedDays.includes(index) ? 'minus' : 'plus'} text-xl text-blue-600`}></div>
                  </button>
                  
                  {expandedDays.includes(index) && (
                    <div className="p-4 bg-white grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Location
                        </label>
                        <select
                          value={selectedLocations[index]}
                          onChange={(e) => handleLocationChange(index, e.target.value)}
                          className="w-full px-4 py-3 border-2 border-blue-200 rounded-lg focus:border-blue-500 focus:outline-none bg-white"
                        >
                          <option value="">-- Select Location --</option>
                          {locationKeys.map(key => (
                            <option key={key} value={key}>{LOCATIONS[key].name}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Hotel Name
                        </label>
                        <input 
                          type="text"
                          value={hotelNames[index]}
                          onChange={(e) => handleHotelChange(index, e.target.value)}
                          className="w-full px-4 py-3 border-2 border-blue-200 rounded-lg focus:border-blue-500 focus:outline-none"
                          placeholder="Enter hotel name"
                        />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <button 
            onClick={onGenerate}
            className="w-full mt-8 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold py-4 px-8 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg"
          >
            Generate Itinerary
          </button>
        </div>
      </div>
    );
  } catch (error) {
    console.error('FormSection component error:', error);
    return null;
  }
}