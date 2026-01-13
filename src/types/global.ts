import { RootStackParamList } from '../navigation/AppNavigator';

export interface MenuItemTypes {
  id: number;
  title: string;
  desc: string;
  disabled: boolean;
  icon: string;
  route?: keyof RootStackParamList;
}
