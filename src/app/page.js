import Banner from "@/component/shared/Banner";
import Footer from "@/component/shared/Footer";
import FriendsGrid from "@/component/shared/FriendsGrid";
import Navbar from "@/component/shared/Navbar";
import RelationshipDetail from "@/component/shared/RelationshipDetail";
import StatsSection from "@/component/shared/StatsSection";


export default function Home() {
  return (
    <>
    <Navbar></Navbar>
    <Banner></Banner>
   <StatsSection></StatsSection>
   <FriendsGrid></FriendsGrid>
   <RelationshipDetail></RelationshipDetail>
    <Footer></Footer>
   
  </>
  );
}
