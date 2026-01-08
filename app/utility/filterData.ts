import { WeatherListResponse, WeatherResponse } from '../@types';

const filterData = (data: WeatherResponse) => {
  if (!(data && data?.list)) {
    return [];
  }

  return data?.list?.filter((el: WeatherListResponse) => {
    return el.dt_txt.includes('12:00:00');
  });
};

export default filterData;
