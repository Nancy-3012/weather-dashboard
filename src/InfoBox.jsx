import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import "./InfoBox.css";

export default function InfoBox({ info }) {
  const INIT_URL =
    "https://images.unsplash.com/photo-1680352267694-a7fd4c33d4e1?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

  const HOT_URL =
    "https://images.unsplash.com/photo-1504370805625-d32c54b16100?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

  const COLD_URL =
    "https://images.unsplash.com/photo-1612208695882-02f2322b7fee?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q09MRCUyMFdFQVRIRVJ8ZW58MHx8MHx8fDA%3D";

  const RAIN_URL =
    "https://images.unsplash.com/photo-1583054994298-cc68ddaca862?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8UkFJTlklMjBXRUFUSEVSfGVufDB8fDB8fHww";

  const getImageUrl = () => {
    if (!info) return INIT_URL;
    if (info.humidity > 80) return RAIN_URL;
    if (info.temp > 25) return HOT_URL;
    return COLD_URL;
  };

  const getBackgroundClass = () => {
    if (!info) return "defaultBackground";
    if (info.humidity > 80) return "rainBackground";
    if (info.temp > 25) return "hotBackground";
    return "coldBackground";
  };

  const imageUrl = getImageUrl();
  const backgroundClass = getBackgroundClass();

  return (
    <div className={`mainBox ${backgroundClass}`} key={backgroundClass}>
      <div className="InfoBox">
        <div className="cardContainer">
          <Card className="weatherCard" sx={{ maxWidth: 400, borderRadius: 4, boxShadow: 5 }}>
            <CardMedia
              component="img"
              height="180"
              image={imageUrl}
              alt="Weather image"
              key={imageUrl}
            />
            <CardContent>
              <Typography variant="h5" component="div" gutterBottom align="center" color="primary">
                {info.city}
              </Typography>
              <Typography variant="body1" component="div" align="center">
                <p>Temperature: <strong>{info.temp}°C</strong></p>
                <p>Humidity: <strong>{info.humidity}%</strong></p>
                <p>Min Temp: {info.tempMin}°C</p>
                <p>Max Temp: {info.tempMax}°C</p>
                <p>Weather: <em>{info.weather}</em></p>
                <p>Feels Like: {info.feelslike}°C</p>
              </Typography>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
