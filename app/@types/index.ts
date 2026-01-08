export interface WeatherListResponse {
  dt: number;
  dt_txt: string;
  main: {
    humidity: number;
    sea_level: number;
    feels_like: number;
    temp: number | string;
  };
  wind: {
    gust: number;
    speed: number;
  };
  weather: Array<{
    main: string;
    icon: string;
  }>;
}

export interface WeatherResponse {
  city: {
    name: string;
    country: string;
    population: string;
    coord: {
      lat: number;
      lon: number;
    };
  };
  list: WeatherListResponse[];
}
