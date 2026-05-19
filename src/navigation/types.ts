import { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  Auth: undefined;
  Main: NavigatorScreenParams<TabParamList>;
};

export type TabParamList = {
  Home: undefined;
  MyPledges: undefined;
  PostRequest: undefined;
  Chats: undefined;
  Profile: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  OTP: { phone: string };
  CompleteProfile: undefined;
};

export type MainStackParamList = {
  Tabs: undefined;
  RequestDetail: { requestId: string };
  CreateRequest: undefined;
  ChatRoom: { chatId: string; requestId: string };
  SelectDonor: { requestId: string };
};