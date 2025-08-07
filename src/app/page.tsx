import Image from "next/image";
import Header from "../app/components/Header/index"
import Dashbord from "./components/Dashboard/layout"

export default function Home() {
  return (
    <div className="font-sans">
     <Header />
     <Dashbord />
    </div>
  );
}
