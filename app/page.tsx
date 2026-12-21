import HomePage from "./home/page";
import HolidaySalePopup from "@/components/holiday-sale/HolidaySalePopup";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Secure Video Streaming & Live Events | ZoikoStream'
};
export default function page(){
return (
  <>
    <HomePage/>
    {/* Holiday Sale popup: homepage only, shown on every visit/refresh (dismissal is not remembered). */}
    <HolidaySalePopup/>
  </>
)
}
