import Reactotron from 'reactotron-react-native';

Reactotron.configure({
  host: 'localhost',
  port: 9090,
})
  .useReactNative()
  .connect();

export default Reactotron;

export const log = (message: string, data?: unknown) => {
  if (__DEV__) {
    Reactotron.log(message, data);
  }
};

export const logError = (error: Error | string, data?: unknown) => {
  if (__DEV__) {
    Reactotron.error(error, data);
  }
};

export const logNetwork = (request: unknown, response?: unknown) => {
  if (__DEV__) {
    Reactotron.log('API Request', { request, response });
  }
};

export const trackStateChange = (action: string, state: unknown) => {
  if (__DEV__) {
    Reactotron.log('State Change', { action, state });
  }
};