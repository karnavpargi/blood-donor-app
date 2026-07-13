import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<TabParamList>;
};

export type AuthStackParamList = {
  Login: undefined;
  OTP: { phone: string };
  CompleteProfile: undefined;
  DeleteData: undefined;
};

export type TabParamList = {
  Home: undefined;
  MyPledges: undefined;
  PostRequest: undefined;
  Chats: undefined;
  Profile: undefined;
};

export type MainStackParamList = {
  Tabs: undefined;
  RequestDetail: { requestId: string };
  CreateRequest: undefined;
  ChatRoom: { chatId: string; requestId: string };
  SelectDonor: { requestId: string };
};

export type AuthScreenProps<T extends keyof AuthStackParamList> = NativeStackScreenProps<AuthStackParamList, T>;
export type TabScreenProps<T extends keyof TabParamList> = BottomTabScreenProps<TabParamList, T>;