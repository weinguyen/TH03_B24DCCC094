import { useState } from 'react';
import axios from 'axios';

interface WeatherData {
  tenThanhPho: string;
  nhietDo?: number;
  moTa?: string;
}

const Weather = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [cityName, setCityName] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchWeather = async () => {
    if (!cityName) return;
    setLoading(true);
    try {
      const response = await axios.get(`https://wttr.in/${cityName}?format=j1`);
      setWeather({
        tenThanhPho: cityName,
        nhietDo: response.data.current_condition[0].temp_C,
        moTa: response.data.current_condition[0].weatherDesc[0].value
      });
    } catch (error) {
      alert('Không tìm thấy thành phố');
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Ứng dụng thời tiết</h2>
      <input
        type="text"
        value={cityName}
        onChange={(e) => setCityName(e.target.value)}
        placeholder="Nhập tên thành phố"
        style={{ padding: '8px', marginRight: '10px' }}
      />
      <button onClick={fetchWeather} disabled={loading} style={{ padding: '8px 16px' }}>
        {loading ? 'Đang tải...' : 'Tìm kiếm'}
      </button>
      {weather && (
        <div style={{ marginTop: '20px' }}>
          <h3>{weather.tenThanhPho}</h3>
          <p>Nhiệt độ: {weather.nhietDo}°C</p>
          <p>Mô tả: {weather.moTa}</p>
        </div>
      )}
    </div>
  );
};

export default Weather;
