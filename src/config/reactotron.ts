import Reactotron from 'reactotron-react-native';
import { AsyncStorage } from '@react-native-async-storage/async-storage';

Reactotron.configure({
  host: 'localhost',
  port: 9090,
  enabled: __DEV__,
})
  .setAsyncStorageHandler(AsyncStorage)
  .useReactNative()
  .connect();

export default Reactotron;

export const log = (message: string, data?: any) => {
  if (__DEV__) {
    Reactotron.log(message, data);
  }
};

export const logError = (error: Error | string, data?: any) => {
  if (__DEV__) {
    Reactotron.error(error, data);
  }
};

export const logNetwork = (request: any, response?: any) => {
  if (__DEV__) {
    Reactotron.apiLog({ request, response });
  }
};

export const trackStateChange = (action: string, state: any) => {
  if (__DEV__) {
    Reactotron.stateActionDidDispatch(action, state);
  }
};