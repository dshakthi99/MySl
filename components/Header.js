function Header() {
  try {
    return (
      <div className="max-w-4xl mx-auto px-6 pt-8" data-name="header" data-file="components/Header.js">
        <div className="text-center bg-gradient-to-br from-blue-100 to-blue-50 p-8 rounded-2xl shadow-lg mb-8">
          <div className="mx-auto mb-6 flex items-center justify-center">
            <img 
              src="https://app.trickle.so/storage/public/images/usr_18189f6070000001/1e364ebe-f630-4daa-a295-4f8be846ab4d.png" 
              alt="MYSL Travel Logo" 
              className="h-20 w-auto object-contain"
            />
          </div>
          <h1 className="text-4xl font-bold text-blue-700 mb-4">MYSL Travel - Itinerary Generator</h1>
          <div className="text-blue-600 text-sm space-y-1">
            <p>📞 +94744102509 | ✉️ info@mysltravel.co | 🌐 www.mysltravel.co</p>

          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}