import { useGet } from './hooks';
import { useState } from 'react';
import { filterData } from './utility';
import { Loader } from './components/UI';
import { WeatherResponse } from './@types';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import {
  View,
  Text,
  Image,
  FlatList,
  Keyboard,
  Pressable,
  StatusBar,
  TextInput,
  StyleSheet,
  ScrollView,
  ImageBackground,
  useWindowDimensions,
  TouchableWithoutFeedback,
} from 'react-native';

const App = () => {
  const { width } = useWindowDimensions();
  const [query, setQuery] = useState<string>('Tashkent');
  const [isShowHeader, setIsShowHeader] = useState<boolean>(true);

  const windowWidth = width - 32 * 2;

  const { data, isLoading, setWaitingValue, isError } =
    useGet<WeatherResponse>();

  if (isLoading) {
    return <Loader visible={isLoading} />;
  }

  const hideHeader = () => {
    setIsShowHeader(prevIsShowHeader => !prevIsShowHeader);
  };

  const currentData = filterData(data as WeatherResponse);

  const rePostQuery = () => {
    setQuery('Tashkent');
    setWaitingValue('Tashkent');
  };

  if (isError || currentData.length <= 0) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          maxWidth: windowWidth,
          paddingHorizontal: 16,
          marginHorizontal: 'auto',
          justifyContent: 'center',
        }}
      >
        <Text
          style={{
            fontSize: 20,
            marginBottom: 10,
            fontWeight: '500',
            textAlign: 'center',
          }}
        >
          Hech qanday ma'lumot topilmadi. Qaytadan so'rov yuborishlik uchun,
          ushbu tugmani bosing.
        </Text>
        <Pressable
          onPress={rePostQuery}
          style={({ pressed }) => [
            {
              borderRadius: 10,
              paddingVertical: 15,
              paddingHorizontal: 30,
              backgroundColor: pressed ? '#3399ffd6' : '#3399ff',
            },
          ]}
        >
          <Text
            style={{
              fontSize: 18,
              color: '#fff',
              textAlign: 'center',
            }}
          >
            Qayta so'rov yuborish
          </Text>
        </Pressable>

        <StatusBar hidden />
      </View>
    );
  }

  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  const lastUpdated = new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  const sendWaitingValue = () => {
    setWaitingValue(query);
  };

  return (
    <SafeAreaProvider>
      <ImageBackground
        resizeMode="cover"
        style={styles.backgroundImage}
        source={require('./assets/images/background-image.jpg')}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <SafeAreaView style={styles.container}>
            <View style={styles.headerContainer}>
              {isShowHeader ? (
                <View style={styles.header}>
                  <View style={styles.headerMiniBox}>
                    <Ionicons color={'white'} size={30} name="location-sharp" />
                    <Text style={styles.headerMiniBoxText}>
                      {data?.city?.name}
                    </Text>
                  </View>
                  <Pressable onPress={hideHeader}>
                    <Ionicons color={'white'} size={30} name="search" />
                  </Pressable>
                </View>
              ) : (
                <View style={styles.inputContainer}>
                  <TextInput
                    value={query}
                    autoFocus={true}
                    onBlur={hideHeader}
                    style={styles.input}
                    onChangeText={setQuery}
                    placeholder="Search location"
                    onSubmitEditing={sendWaitingValue}
                  />
                  <Ionicons
                    size={25}
                    name="search"
                    color={'white'}
                    style={styles.inputSearchIcon}
                  />
                </View>
              )}

              <View>
                <Text style={styles.headerContentDate}>
                  Today, {new Date().getDate()} {months[new Date().getMonth()]}
                </Text>
                <Text style={styles.headerContentUpdated}>
                  Updated as of {lastUpdated}
                </Text>
              </View>
            </View>

            <View>
              <View>
                <Text style={styles.weatherType}>
                  {currentData[0]?.weather[0].main}
                </Text>
                <View style={styles.temporary}>
                  <Text style={styles.temporaryDegree}>
                    {currentData[0]?.main.temp}
                  </Text>
                  <Text style={styles.temporaryIcon}>ºC F</Text>
                </View>
              </View>

              <ScrollView
                horizontal={true}
                pagingEnabled={true}
                contentContainerStyle={styles.infos}
                showsHorizontalScrollIndicator={false}
              >
                <View>
                  <Ionicons
                    size={30}
                    color="#fff"
                    name="water-outline"
                    style={styles.infosIcon}
                  />
                  <Text style={styles.infosType}>humidity</Text>
                  <Text style={styles.infosNumber}>
                    {currentData[0]?.main.humidity}%
                  </Text>
                </View>
                <View>
                  <Ionicons
                    size={30}
                    name="person"
                    color="#fff"
                    style={styles.infosIcon}
                  />
                  <Text style={styles.infosType}>Population</Text>
                  <Text style={styles.infosNumber}>
                    {data && data?.city?.population}
                  </Text>
                </View>
                <View>
                  <Ionicons
                    size={30}
                    name="leaf"
                    color="#fff"
                    style={styles.infosIcon}
                  />
                  <Text style={styles.infosType}>wind</Text>
                  <Text style={styles.infosNumber}>
                    {currentData[0]?.wind?.speed} km/h
                  </Text>
                </View>
                <View>
                  <Ionicons
                    size={30}
                    color="#fff"
                    style={styles.infosIcon}
                    name="thermometer"
                  />
                  <Text style={styles.infosType}>feels like</Text>
                  <Text style={styles.infosNumber}>
                    {currentData[0]?.main.feels_like}°
                  </Text>
                </View>
                <View>
                  <Ionicons
                    size={30}
                    color="#fff"
                    name="trending-down"
                    style={styles.infosIcon}
                  />
                  <Text style={styles.infosType}>Sea Level</Text>
                  <Text style={styles.infosNumber}>
                    {currentData[0]?.main?.sea_level} hPa
                  </Text>
                </View>
              </ScrollView>

              <View>
                <FlatList
                  horizontal={true}
                  data={currentData}
                  decelerationRate="fast"
                  style={styles.weekdays}
                  snapToAlignment="center"
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={{
                    gap: 20,
                    paddingLeft: 10,
                    paddingRight: 20,
                    alignItems: 'center',
                  }}
                  renderItem={({ item }) => {
                    return (
                      <View>
                        <Text style={styles.day}>
                          {new Date(item.dt * 1000).toLocaleDateString('uz', {
                            weekday: 'short',
                          })}
                        </Text>
                        <Image
                          style={{ width: 50, height: 50 }}
                          source={{
                            uri: `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`,
                          }}
                        />
                        <Text style={styles.weekDegree}>{item.main.temp}º</Text>
                        <Text style={styles.rangeNumber}>
                          {Math.round(item.wind.speed * 3.6)}-
                          {Math.round(item.wind.gust * 3.6)} km\h
                        </Text>
                      </View>
                    );
                  }}
                />
              </View>
            </View>
          </SafeAreaView>
        </TouchableWithoutFeedback>

        <StatusBar hidden />
      </ImageBackground>
    </SafeAreaProvider>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 30,
    paddingHorizontal: 16,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  backgroundImage: {
    flex: 1,
  },
  headerContainer: {
    gap: 30,
    flexDirection: 'column',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerMiniBox: {
    gap: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerMiniBoxText: {
    fontSize: 18,
    color: '#fff',
    shadowRadius: 4,
    fontWeight: 'bold',
    shadowOpacity: 0.25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
  },
  headerContentDate: {
    fontSize: 24,
    fontWeight: 700,
    marginBottom: 3,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  headerContentUpdated: {
    fontSize: 14,
    fontWeight: 300,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  weatherType: {
    fontSize: 36,
    fontWeight: 700,
    marginBottom: 30,
    color: '#FFFFFF',
    shadowOpacity: 0.25,
    textAlign: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
  },
  temporary: {
    position: 'relative',
  },
  temporaryDegree: {
    fontSize: 86,
    fontWeight: 500,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  temporaryIcon: {
    top: -20,
    left: 200,
    right: 50,
    fontSize: 24,
    fontWeight: 700,
    color: '#FFFFFF',
    textAlign: 'center',
    position: 'absolute',
  },
  infos: {
    gap: 20,
    flex: 1,
    marginBottom: 18,
  },
  infosIcon: {
    marginBottom: 10,
    textAlign: 'center',
  },
  infosType: {
    fontSize: 14,
    lineHeight: 16,
    color: '#fff',
    fontWeight: 400,
    marginBottom: 10,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  infosNumber: {
    fontSize: 14,
    lineHeight: 16,
    color: '#fff',
    fontWeight: 400,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  weekdays: {
    padding: 16,
    borderRadius: 24,
    backgroundColor: 'rgba(83, 83, 83,0.6)',
  },
  day: {
    fontSize: 14,
    lineHeight: 16,
    fontWeight: 400,
    marginBottom: 10,
    color: '#ECECEC',
    textAlign: 'center',
  },
  weekDegree: {
    fontSize: 16,
    fontWeight: 400,
    marginBottom: 5,
    color: '#ECECEC',
    textAlign: 'center',
  },
  rangeNumber: {
    fontSize: 10,
    fontWeight: 400,
    color: '#ECECEC',
  },
  inputContainer: {
    height: 50,
    width: '100%',
    borderWidth: 2,
    borderRadius: 20,
    position: 'relative',
    borderColor: 'white',
    borderStyle: 'solid',
    paddingHorizontal: 20,
    paddingRight: 0,
  },
  input: {
    top: 0,
    left: 0,
    fontSize: 15,
    width: '100%',
    height: '100%',
    color: '#fff',
    fontWeight: 400,
    position: 'absolute',
    paddingHorizontal: 20,
  },
  inputSearchIcon: {
    top: 10,
    right: 10,
    position: 'absolute',
  },
});
