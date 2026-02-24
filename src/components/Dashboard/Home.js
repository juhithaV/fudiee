import Footer from "../Footer";
import Navbar from "../Navbar";
import Image from '../../assets/home-background.jpg'
import { useEffect, useState } from "react";
import { CategoryService } from "../../service/Category";
import Category from "../Restaurant/Category";
import { Restaurant } from "../../model/Restaurant";
import { RestaurantService } from "../../service/RestaurantService";
import { Search, MapPin, Filter, ArrowRight } from 'lucide-react';
import RestaurantCard from '../Restaurant/RestaurantCard';

function Home() {



    //     const homeStyles = {
    //         body: {
    //             height: "100vh",
    //             width: "100vw",
    //         },
    //         homeBody: {
    //             height: "auto"
    //         },
    //         background: {
    //             position: "relative",

    //         }
    //     }



    //     return (
    //         <>
    //             <div className="home" style={homeStyles.body} >
    //                 <Navbar />
    //                 <div className="homeBody" style={homeStyles.homeBody}>
    //                     <span style={homeStyles.background}><img src="" className="img-fluid w-80 vh-50 object-fit-cover" alt="background" /></span>
    //                     <Category />
    //                 </div>
    //                 <Footer />
    //             </div>
    //         </>
    //     )
    // }

    // export default Home;

    const [restaurants, setRestaurants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');

    const categories = ['All', 'Burgers', 'Pizza', 'Sushi', 'Pasta', 'Desserts', 'Beverages'];

    useEffect(() => {
        const fetchRestaurants = async () => {
            const data = await RestaurantService.getAll();
            setRestaurants(data);
            setLoading(false);
        };
        fetchRestaurants();
    }, []);

    const filteredRestaurants = restaurants.filter(res => {
        const matchesSearch = res.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            res.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = activeCategory === 'All' || res.menu.some(m => m.category === activeCategory);
        return matchesSearch && matchesCategory;
    });


    const homeStyles = {
        container: {
            display: "flex",
            flexDirection: "column",
            gap: "2rem",
            padding: "1rem",
            fontFamily:
                "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",
        },

        heroSection: {
            position: "relative",
            height: "400px",
            borderRadius: "1.5rem",
            overflow: "hidden",
            boxShadow: "0 25px 50px rgba(0,0,0,0.25)",
        },
        heroImage: {
            width: "100%",
            height: "100%",
            objectFit: "cover",
        },
        heroOverlay: {
            position: "absolute",
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            background: "linear-gradient(to right, rgba(0,0,0,0.8), rgba(0,0,0,0.4), transparent)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "2rem 4rem",
        },
        heroTitle: {
            fontSize: "2.5rem",
            fontWeight: 900,
            color: "#fff",
            lineHeight: 1.1,
        },
        heroTitleHighlight: {
            color: "#f97316", // orange-500
        },
        heroText: {
            marginTop: "1rem",
            fontSize: "1.125rem",
            maxWidth: "24rem",
            color: "#e5e7eb",
        },
        searchWrapper: {
            marginTop: "2rem",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            maxWidth: "32rem",
        },
        searchBox: {
            display: "flex",
            alignItems: "center",
            padding: "0.25rem 1rem",
            borderRadius: "1rem",
            backgroundColor: "#fff",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        },
        searchInput: {
            flex: 1,
            padding: "0.75rem",
            border: "none",
            outline: "none",
            fontSize: "0.875rem",
            color: "#374151",
        },
        findButton: {
            marginTop: "1rem",
            padding: "1rem 2rem",
            backgroundColor: "#f97316",
            color: "#fff",
            fontWeight: 700,
            borderRadius: "1rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.5rem",
            cursor: "pointer",
            border: "none",
        },

        locationBar: {
            backgroundColor: "#fff7ed",
            border: "1px solid #ffedd5",
            borderRadius: "1rem",
            padding: "1rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
        },
        locationInfo: {
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
        },
        locationIcon: {
            backgroundColor: "#f97316",
            padding: "0.5rem",
            borderRadius: "50%",
            color: "#fff",
        },
        locationTextSmall: {
            fontSize: "0.625rem",
            color: "#f97316",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
        },
        locationText: {
            fontSize: "0.875rem",
            fontWeight: 600,
            color: "#1f2937",
        },
        locationButton: {
            fontSize: "0.875rem",
            fontWeight: 700,
            color: "#f97316",
            background: "none",
            border: "none",
            cursor: "pointer",
            textDecoration: "underline",
        },

        categoryBar: {
            display: "flex",
            gap: "1rem",
            overflowX: "auto",
            paddingBottom: "1rem",
        },
        categoryButton: (active) => ({
            whiteSpace: "nowrap",
            padding: "0.625rem 1.5rem",
            borderRadius: "9999px",
            fontSize: "0.875rem",
            fontWeight: 700,
            border: "1px solid",
            borderColor: active ? "#f97316" : "#e5e7eb",
            backgroundColor: active ? "#f97316" : "#fff",
            color: active ? "#fff" : "#4b5563",
            cursor: "pointer",
        }),

        restaurantGrid: {
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: "2rem",
            marginTop: "1rem",
        },

        noResults: {
            textAlign: "center",
            padding: "5rem 1rem",
            backgroundColor: "#f9fafb",
            borderRadius: "1.5rem",
            border: "2px dashed #d1d5db",
        },

        promoBanner: {
            position: "relative",
            backgroundColor: "#111827",
            borderRadius: "1.5rem",
            padding: "2rem",
            overflow: "hidden",
            color: "#fff",
        },
        promoTextWrapper: {
            position: "relative",
            zIndex: 10,
            maxWidth: "24rem",
        },
        promoCode: {
            fontFamily: "monospace",
            backgroundColor: "rgba(255,255,255,0.1)",
            padding: "0.25rem 0.5rem",
            borderRadius: "0.5rem",
        },
        promoImage: {
            position: "absolute",
            top: 0,
            right: 0,
            width: "50%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.6,
            display: "block",
        },
    };

    return (
        <div className="home" style={homeStyles.body} >
            <Navbar />
            <div style={homeStyles.container}>
                

                <section style={homeStyles.heroSection}>
                    <img
                        src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=80"
                        alt="Banner"
                        style={homeStyles.heroImage}
                    />
                    <div style={homeStyles.heroOverlay}>
                        <h1 style={homeStyles.heroTitle}>
                            Craving for <span style={homeStyles.heroTitleHighlight}>Delicious?</span>
                        </h1>
                        <p style={homeStyles.heroText}>
                            The quickest way to get your favorite meals delivered straight to your door.
                        </p>

                        <div style={homeStyles.searchWrapper}>
                            <div style={homeStyles.searchBox}>
                                <Search style={{ color: "#9ca3af", width: "1.25rem", height: "1.25rem", marginRight: "0.75rem" }} />
                                <input
                                    type="text"
                                    placeholder="Search for restaurants or dishes..."
                                    style={homeStyles.searchInput}
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <button style={homeStyles.findButton}>
                                Find Food <ArrowRight style={{ width: "1.25rem", height: "1.25rem" }} />
                            </button>
                        </div>
                    </div>
                </section>

                

                <div style={homeStyles.locationBar}>
                    <div style={homeStyles.locationInfo}>
                        <div style={homeStyles.locationIcon}>
                            <MapPin style={{ width: "1.25rem", height: "1.25rem" }} />
                        </div>
                        <div>
                            <p style={homeStyles.locationTextSmall}>Delivering to</p>
                            <p style={homeStyles.locationText}>Your Current Location</p>
                        </div>
                    </div>
                    <button style={homeStyles.locationButton}>Change</button>
                </div>

                


                <div style={homeStyles.categoryBar}>
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            style={homeStyles.categoryButton(activeCategory === cat)}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                
                <section style={homeStyles.restaurantGrid}>
                    {loading ? (
                        [1, 2, 3, 4, 5, 6].map((i) => (
                            <div key={i} style={{ height: "16rem", backgroundColor: "#e5e7eb", borderRadius: "1.5rem", animation: "pulse 1.5s infinite" }}></div>
                        ))
                    ) : filteredRestaurants.length > 0 ? (
                        filteredRestaurants.map((res) => <RestaurantCard key={res.id} restaurant={res} />)
                    ) : (
                        <div style={homeStyles.noResults}>
                            <div style={{ display: "inline-block", padding: "1rem", backgroundColor: "#f3f4f6", borderRadius: "50%", marginBottom: "1rem" }}>
                                <Search style={{ width: "2rem", height: "2rem", color: "#9ca3af" }} />
                            </div>
                            <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#1f2937" }}>No restaurants found</h3>
                            <p style={{ color: "#6b7280", marginTop: "0.5rem" }}>Try searching for something else or clear filters.</p>
                            <button
                                onClick={() => {
                                    setSearchQuery("");
                                    setActiveCategory("All");
                                }}
                                style={{ marginTop: "1.5rem", color: "#f97316", fontWeight: 700, background: "none", border: "none", cursor: "pointer", textDecoration: "underline" }}
                            >
                                Show all restaurants
                            </button>
                        </div>
                    )}
                </section>

                
                <section style={homeStyles.promoBanner}>
                    <div style={homeStyles.promoTextWrapper}>
                        <span style={{ color: "#f97316", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>Special Offer</span>
                        <h2 style={{ fontSize: "2rem", fontWeight: 900, marginTop: "0.5rem", lineHeight: 1.1 }}>Get 50% Off Your First Order!</h2>
                        <p style={{ color: "#9ca3af", marginTop: "1rem", fontSize: "1rem" }}>
                            Use code <span style={homeStyles.promoCode}>WELCOME50</span>
                        </p>
                        <button
                            style={{ marginTop: "2rem", padding: "1rem 2.5rem", borderRadius: "1rem", fontWeight: 900, cursor: "pointer", backgroundColor: "#fff", color: "#000", border: "none", transition: "all 0.3s" }}
                            onMouseOver={(e) => { e.currentTarget.style.backgroundColor = "#f97316"; e.currentTarget.style.color = "#fff"; }}
                            onMouseOut={(e) => { e.currentTarget.style.backgroundColor = "#fff"; e.currentTarget.style.color = "#000"; }}
                        >
                            Order Now
                        </button>
                    </div>
                    <img
                        src="https://images.unsplash.com/photo-1544025162-d76694265947?w=800"
                        alt="Food"
                        style={homeStyles.promoImage}
                    />
                </section>
            </div>
            <Footer />
        </div>
    );
}



export default Home;

