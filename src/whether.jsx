import {  useState, useEffect  } from 'react'

const Whether = () => {

  const [city, setCity] = useState("")
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  
  const API_KEY = "def3fa2c754d4a75896113205261507"

  useEffect(() => {
    const lastCity = localStorage.getItem("lastCity")
    if (lastCity) {
      setCity(lastCity)
    }
  }, [])

  function fetchWeather() {

    if (city.trim() === "") {
     setError("Pehle city ka naam likho! 🏙️")
    return
   }
   
    setLoading(true)
    setWeather(null)
    setError("")

   
   fetch(
      `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=no`
)
      .then(response => {
        if (!response.ok) {
          throw new Error("City nahi mili! Dobara check karo.")
        }
        return response.json()
      })
      .then(data => {
        setWeather(data)
        setLoading(false)
        localStorage.setItem("lastCity", city)
        setCity("")
      })
      .catch(err => {   
        setError(err.message)
        setLoading(false)
      })
  }

  return (
    <div className="min-h-screen  bg-linear-to-br from-blue-400 to-purple-500 flex items-center justify-center p-4">

      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">

        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          🌤️ Weather App
        </h1>

        {/* Search Row */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={city}
            onChange={e => setCity(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && fetchWeather()}
            placeholder="City name likho..."
            className="flex-1 border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-blue-500 text-gray-700"
          />
          <button
            onClick={fetchWeather}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold transition"
          >
            Search
          </button>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-8">
            <p className="text-blue-500 text-lg font-medium">
              ⏳ Data aa raha hai...
            </p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-100 border border-red-300 rounded-xl p-4 text-center">
            <p className="text-red-600 font-medium">❌ {error}</p>
          </div>
        )}

        {/* Weather Data */}
        {weather && !loading && (
          <div className="text-center">

            {/* City Name */}
           <h2 className="text-2xl font-bold text-gray-800 mb-1">
               📍{weather.location.name}, {weather.location.country}
            </h2>

            {/* Weather Icon */}
            <img
              src={weather.current.condition.icon}
              alt="weather icon"
              className="mx-auto"
            />

            {/* Temperature */}
            <p className="text-6xl font-bold text-blue-500 mb-2">
              {Math.round(weather.current.temp_c)}°C
            </p>

            {/* Description */}
            <p className="text-gray-500 capitalize mb-6">
              {weather.current.condition.text}
            </p>

            {/* Details Grid */}
            <div className="grid grid-cols-3 gap-4">

              <div className="bg-blue-50 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1">Feels Like</p>
                <p className="font-bold text-gray-800">
                  {Math.round(weather.current.feelslike_c)}°C
                </p>
              </div>

              <div className="bg-blue-50 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1">Humidity</p>
                <p className="font-bold text-gray-800">
                  {weather.current.humidity}%
                </p>
              </div>

              <div className="bg-blue-50 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1">Wind</p>
                <p className="font-bold text-gray-800">
                  {weather.current.wind_kph} km/h
                </p>
              </div>

            </div>
          </div>
        )}

        {/* Default State — kuch nahi search kiya abhi */}
        {!weather && !loading && !error && (
          <div className="text-center py-8">
            <p className="text-6xl mb-4">🌍</p>
            <p className="text-gray-400">
              Koi bhi city search karo!
            </p>
          </div>
        )}

      </div>
    </div>
  )
  }

export default Whether