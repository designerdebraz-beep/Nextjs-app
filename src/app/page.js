
// import Banner from "@/component/shared/Banner";
// import Footer from "@/component/shared/Footer";
// import FriendsGrid from "@/component/shared/FriendsGrid";

// import RelationshipDetail from "@/component/shared/RelationshipDetail";
// import StatsSection from "@/component/shared/StatsSection";


// export default function Home() {

//   return (
//     <>
 
//    <Banner></Banner>
//    <StatsSection></StatsSection>
//    <FriendsGrid></FriendsGrid>
//    {/* <RelationshipDetail></RelationshipDetail> */}
    
   
//   </>
//   );
// }

// "use client";


import Banner from "@/component/shared/Banner";
import Footer from "@/component/shared/Footer";
import FriendsGrid from "@/component/shared/FriendsGrid";
import RelationshipDetail from "@/component/shared/RelationshipDetail";
import StatsSection from "@/component/shared/StatsSection";

export default function Home() {
  

  return (
    <main className="min-h-screen bg-slate-50">
     
       
        
      
        
        <>
          <Banner />
          <StatsSection />
          <FriendsGrid/>
          {/* <RelationshipDetail /> */}
        </>
      
      <Footer />
    </main>
  );
}