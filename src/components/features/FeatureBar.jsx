import {
    Truck,
    Headphones,
    ShieldCheck,
    Leaf,
} from "lucide-react";
import FeatureItem from "./FeatureItem";

function FeatureBar() {

    const features = [
        {
            title: "Free Shipping",
            description: "Orders over $150",
            icon: Truck,
        },
        {
            title: "24/7 Support",
            description: "Expert guidance",
            icon: Headphones,
        },
        {
            title: "Secure Payment",
            description: "Protected checkout",
            icon: ShieldCheck,
        },
        {
            title: "Sustainable",
            description: "Eco-friendly materials",
            icon: Leaf,
        },
    ];

    return (
        <section className=" p-16 grid grid-cols-4 gap-6">
            {features.map((feature) => (
                <FeatureItem
                    key={feature.title}
                    feature={feature}
                />
            ))}
        </section>
    )
}

export default FeatureBar;