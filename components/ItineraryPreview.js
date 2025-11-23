function ItineraryPreview({ selectedLocations, hotelNames, guestName, travelDates, travelers, onPrint }) {
  try {
    const validLocations = selectedLocations.map((loc, idx) => ({ loc, hotel: hotelNames[idx] })).filter(item => item.loc !== '');

    return (
      <div data-name="itinerary-preview" data-file="components/ItineraryPreview.js">
        <div className="max-w-4xl mx-auto px-6 mb-8 no-print">
          <button 
            onClick={onPrint}
            className="w-full bg-green-600 text-white font-bold py-4 px-8 rounded-lg hover:bg-green-700 transition-all shadow-lg flex items-center justify-center gap-2"
          >
            <div className="icon-printer text-xl"></div>
            Print / Save as PDF
          </button>
        </div>

        <div className="max-w-4xl mx-auto px-6 print-only" style={{display: 'block'}}>
          <div className="text-center bg-gradient-to-br from-blue-100 to-blue-50 p-8 rounded-2xl mb-8">
            <div className="mx-auto mb-6 flex items-center justify-center">
              <img 
                src="https://app.trickle.so/storage/public/images/usr_18189f6070000001/1e364ebe-f630-4daa-a295-4f8be846ab4d.png" 
                alt="MYSL Travel Logo" 
                className="h-20 w-auto object-contain"
              />
            </div>
            <h1 className="text-4xl font-bold text-blue-700 mb-4">MYSL Travel -  Itinerary</h1>
            <div className="text-blue-600 text-sm">
              📞 +94744102509 | ✉️ info@mysltravel.co | 🌐 www.mysltravel.co

            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-2xl mb-8 border-l-4 border-blue-400">
            <h3 className="text-xl font-bold text-blue-700 mb-4">🎯 Trip Details</h3>
            <p className="mb-2"><strong>Guest Name:</strong> <span className="editable-field">{guestName || '[Guest Name]'}</span></p>
            <p className="mb-2"><strong>Travel Dates:</strong> <span className="editable-field">{travelDates || '[DD/MM/YYYY - DD/MM/YYYY]'}</span></p>
            <p><strong>Number of Travelers:</strong> <span className="editable-field">{travelers || '[Number]'}</span></p>
          </div>

          <div className="bg-white p-6 rounded-2xl mb-8 shadow-md">
            <h2 className="text-2xl font-bold text-blue-700 mb-4">✨ Welcome to Your Sri Lankan Adventure</h2>
            <p className="text-gray-700">
              This presents a thoughtfully curated travel itinerary, designed to offer a harmonious blend of immersive
              exploration and authentic cultural encounters in Sri Lanka. Carefully structured to optimize your time and
              budget, this journey is engineered to be as seamless as it is inspiring, and memorable adventure from beginning
              to end.
            </p>
          </div>

          <h2 className="text-3xl font-bold text-center text-blue-700 mb-8">📅 Your Journey</h2>

          {validLocations.map((item, index) => {
            const location = LOCATIONS[item.loc];
            return (
              <div key={index} className="day-card mb-6">
                <div className="day-header">
                  DAY {index + 1}: {location.name.toUpperCase()} {location.emoji}
                </div>
                <div className="p-6">
                  <div className="italic text-gray-700 mb-4 p-4 bg-white bg-opacity-70 rounded-lg">
                    {location.description}
                  </div>
                  <h4 className="font-bold text-blue-700 mb-3">🎯 Activities:</h4>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    {location.activities.map((activity, i) => (
                      <li key={i}>{activity}</li>
                    ))}
                  </ul>
                  <div className="mt-4 bg-gradient-to-br from-blue-50 to-white p-4 rounded-lg font-semibold text-blue-700">
                    🏨 Hotel: <span className="editable-field">{item.hotel || '[Hotel Name]'}</span> (5★)
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  } catch (error) {
    console.error('ItineraryPreview component error:', error);
    return null;
  }
}