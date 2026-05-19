import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<TabParamList>;
};

export type AuthStackParamList = {
  Login: undefined;
  OTP: { phone: string };
  CompleteProfile: undefined;
};

export type AuthStackScreenProps<T extends keyof AuthStackParamList> = 
  CompositeScreenProps<
    NativeStackScreenProps<AuthStackParamList, T>,
    BottomTabScreenProps<TabParamList>
  >;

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

export type AppNavigationProp = NativeStackScreenProps<RootStackParamList>;
export type TabNavigationProp = BottomTabScreenProps<TabParamList>;