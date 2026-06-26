import ProductList from "../components/products/ProductList";
import Navbar from "../components/layout/Navbar";
import HeroSection from "../components/hero/HeroSection";
import FeatureBar from "../components/features/FeatureBar";
import CollectionGrid from "../components/collections/CollectionGrid";
function Home() {
    return(
        <>
            <HeroSection />
            <FeatureBar />
            <CollectionGrid />
            <ProductList />
        </>
        
    )
}

export default Home;