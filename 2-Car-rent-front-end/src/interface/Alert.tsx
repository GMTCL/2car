interface AlertReduxDataType {
  title: string;
  detail: string;
  confirmText?: string;
  confirmColor?: string ;
  confirmFunction?: () => void;
  show: boolean;
}