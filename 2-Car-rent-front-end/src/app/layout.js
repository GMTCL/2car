import { Noto_Sans_Thai } from "next/font/google";
import "../styles/globals.css";
import { StoreProvider } from "@/redux/provider";
import DndProviderWrapper from "@/components/DndProviderWrapper";
import CustomDragLayer from "@/components/CustomDragLayer";

const notoSansThai = Noto_Sans_Thai({
  variable: "--font-notosans-thai",
  subsets: ["latin"],
});

export const metadata = {
  title: "2 Car Rent",
  description: "UI",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${notoSansThai.variable} antialiased`}>
        <StoreProvider>
          <DndProviderWrapper>
            <CustomDragLayer/>
            {children}</DndProviderWrapper>
        </StoreProvider>
      </body>
    </html>
  );
}
