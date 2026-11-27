import{ useState } from "react";

function serviceFilter(){
    const [activeCategory, setActiveCategory] = useState("All");

    const services = [
        {id:1, title: "Web Development", category:"Development"},
        {id:2, title: "Mobile App Development", category:"Development"},
        {id:3, title: "UI/UX Design", category:"Design"},
        {id:4, title: "Graphic Design", category:"Design"},
    
    ];

    const filteredServices =
    activeCategory === "All"
    ? services
    : services.filter(
        (services) => services.category === activeCategory
    );

    return(
        <section>
            <h2>Our Services</h2>

            <div className="filter-buttons">
                {["All", "Development", "Design"].map((category)=>(
                    <button key={category}
                    onClick={()=>setActiveCategory(category)}>{category}</button>
                ))}
            </div>

            <div className="services-grid">
                {filteredServices.map((service)=>(
                    <article key={service.id} className="service-card">
                        <h2>{service.title}</h2>
                        <p>{service.category}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default serviceFilter;