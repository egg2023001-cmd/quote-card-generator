export interface QuoteCardProps {
  text: string;
  userName: string;
  email: string;
  fontFamily: string;
}

export interface ConfigPanelProps {
  text: string;
  setText: (text: string) => void;
  userName: string;
  setUserName: (name: string) => void;
  email: string;
  setEmail: (email: string) => void;
  fontFamily: string;
  setFontFamily: (font: string) => void;
  onDownload: () => void;
  isGenerating: boolean;
}
