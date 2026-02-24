import { useEffect, useState } from "react";
import { RestaurantService } from "../../service/RestaurantService";
import { useParams } from "react-router-dom";
import { ArrowLeft, Link, Plus } from 'lucide-react';
import { Cart } from "../Cart/Cart";
import { Star, Clock, MapPin, Heart, Share2, Search } from 'lucide-react';
import Navbar from "../Navbar";

function Restaurant() {

    const { id } = useParams();
    const [restaurant, setRestaurant] = useState();
    const [loading, setLoading] = useState(true);
    const { addToCart, cart, updateQuantity } = Cart();
    const [isFavorite, setIsFavorite] = useState(false);
    const [menu, setMenu] = useState([]);

    useEffect(() => {
        const fetchRestaurant = async () => {
            if (id) {
                const data = await RestaurantService.getById(id);
                setRestaurant(data || null);
                setMenu(data['menu']);
                setLoading(false);
            }
        };
        fetchRestaurant();
    }, [id]);

    if (loading) return <div className="flex h-screen items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div></div>;
    if (!restaurant) return <div className="text-center py-20">Restaurant not found</div>;

    const getQuantity = (itemId) => {
        return cart.find(i => i.id === itemId)?.quantity || 0;
    };

    const styles = {
        /* Page */
        container: {
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            animation: "fadeIn 0.5s ease-in-out"
        },

        /* Back link */
        backLink: {
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "14px",
            fontWeight: 700,
            color: "#6B7280",
            textDecoration: "none",
            transition: "color 0.2s ease"
        },

        /* Header */
        header: {
            backgroundColor: "#FFFFFF",
            borderRadius: "24px",
            border: "1px solid #E5E7EB",
            padding: "32px",
            display: "flex",
            gap: "32px"
        },

        imageWrapper: {
            width: "33%",
            height: "256px",
            borderRadius: "16px",
            overflow: "hidden",
            boxShadow: "inset 0 2px 4px rgba(0,0,0,0.05)"
        },

        image: {
            width: "100%",
            height: "100%",
            objectFit: "cover"
        },

        headerInfo: {
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between"
        },

        headerTop: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: "16px"
        },

        title: {
            fontSize: "36px",
            fontWeight: 900,
            color: "#111827"
        },

        description: {
            marginTop: "8px",
            fontSize: "18px",
            color: "#6B7280"
        },

        headerActions: {
            display: "flex",
            gap: "8px"
        },

        iconButton: {
            padding: "12px",
            borderRadius: "50%",
            border: "1px solid #E5E7EB",
            backgroundColor: "#FFFFFF",
            color: "#9CA3AF",
            cursor: "pointer",
            transition: "all 0.2s ease"
        },

        favoriteActive: {
            backgroundColor: "#FEF2F2",
            borderColor: "#FECACA",
            color: "#EF4444",
            transform: "scale(1.1)",
            boxShadow: "0 6px 12px rgba(239,68,68,0.25)"
        },

        metaRow: {
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "24px",
            marginTop: "24px"
        },

        metaItem: {
            display: "flex",
            alignItems: "center",
            gap: "8px",
            color: "#6B7280",
            fontSize: "14px",
            fontWeight: 500
        },

        rating: {
            fontWeight: 700,
            color: "#111827"
        },

        reviewCount: {
            fontSize: "12px",
            color: "#9CA3AF"
        },

        dividerRow: {
            marginTop: "32px",
            paddingTop: "24px",
            borderTop: "1px solid #E5E7EB",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
        },

        openStatus: {
            display: "flex",
            alignItems: "center",
            gap: "12px"
        },

        statusDot: {
            width: "12px",
            height: "12px",
            borderRadius: "50%",
            backgroundColor: "#22C55E"
        },

        openText: {
            fontSize: "12px",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            color: "#374151"
        },

        closeTime: {
            fontSize: "12px",
            color: "#9CA3AF",
            fontWeight: 500
        },

        /* Layout below header */
        contentGrid: {
            display: "grid",
            gridTemplateColumns: "1fr 3fr",
            gap: "32px"
        },

        /* Categories */
        sidebar: {
            display: "flex",
            flexDirection: "column",
            gap: "8px"
        },

        categoryBox: {
            backgroundColor: "#FFFFFF",
            borderRadius: "16px",
            padding: "16px",
            border: "1px solid #E5E7EB",
            position: "sticky",
            top: "96px"
        },

        categoryTitle: {
            fontSize: "18px",
            fontWeight: 900,
            marginBottom: "16px",
            color: "#1F2937"
        },

        categoryButton: {
            width: "100%",
            textAlign: "left",
            padding: "8px 16px",
            borderRadius: "12px",
            fontSize: "14px",
            fontWeight: 700,
            color: "#4B5563",
            background: "transparent",
            border: "none",
            cursor: "pointer",
            transition: "all 0.2s ease"
        },

        /* Search */
        searchBox: {
            display: "flex",
            alignItems: "center",
            backgroundColor: "#FFFFFF",
            borderRadius: "16px",
            border: "1px solid #E5E7EB",
            padding: "12px 24px"
        },

        searchInput: {
            width: "100%",
            border: "none",
            outline: "none",
            fontSize: "14px",
            fontWeight: 500,
            color: "#374151"
        },

        /* Menu */
        sectionTitle: {
            fontSize: "24px",
            fontWeight: 900,
            color: "#111827"
        },

        menuGrid: {
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "24px"
        },

        menuCard: {
            display: "flex",
            backgroundColor: "#FFFFFF",
            borderRadius: "16px",
            border: "1px solid #E5E7EB",
            overflow: "hidden",
            transition: "all 0.3s ease"
        },

        menuInfo: {
            flex: 1,
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between"
        },

        menuName: {
            fontWeight: 700,
            color: "#111827"
        },

        menuDescription: {
            marginTop: "4px",
            fontSize: "14px",
            color: "#6B7280",
            lineHeight: 1.6
        },

        menuFooter: {
            marginTop: "16px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
        },

        price: {
            fontSize: "18px",
            fontWeight: 900,
            color: "#111827"
        },

        addButton: {
            backgroundColor: "#F97316",
            color: "#FFFFFF",
            padding: "10px",
            borderRadius: "50%",
            border: "none",
            cursor: "pointer",
            boxShadow: "0 4px 10px rgba(249,115,22,0.3)"
        },

        quantityBox: {
            display: "flex",
            alignItems: "center",
            gap: "12px",
            backgroundColor: "#FFF7ED",
            border: "1px solid #FED7AA",
            borderRadius: "999px",
            padding: "4px 8px"
        },

        quantityBtn: {
            padding: "6px",
            backgroundColor: "#FFFFFF",
            borderRadius: "50%",
            border: "none",
            cursor: "pointer",
            color: "#F97316",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
        },

        quantityText: {
            fontSize: "14px",
            fontWeight: 900,
            color: "#C2410C",
            width: "16px",
            textAlign: "center"
        },

        menuImageWrapper: {
            width: "160px",
            overflow: "hidden"
        },

        menuImage: {
            width: "100%",
            height: "100%",
            objectFit: "cover"
        }
    };



    return (
        <div style={styles.container}>
            <Navbar />
            <Link to="/" style={styles.backLink}>
                <ArrowLeft width={16} height={16} />
                Back to Explore
            </Link>

            {/* Header Info */}
            <header style={styles.header}>
                <div style={styles.imageWrapper}>
                    <img
                        src={restaurant.image}
                        alt={restaurant.name}
                        style={styles.image}
                    />
                </div>

                <div style={styles.headerInfo}>
                    <div>
                        <div style={styles.headerTop}>
                            <div>
                                <h1 style={styles.title}>{restaurant.name}</h1>
                                <p style={styles.description}>{restaurant.description}</p>
                            </div>

                            <div style={styles.headerActions}>
                                <button
                                    onClick={() => setIsFavorite(!isFavorite)}
                                    style={{
                                        ...styles.iconButton,
                                        ...(isFavorite ? styles.favoriteActive : {})
                                    }}
                                >
                                    <Heart width={20} height={20} />
                                </button>

                                <button style={styles.iconButton}>
                                    <Share2 width={20} height={20} />
                                </button>
                            </div>
                        </div>

                        <div style={styles.metaRow}>
                            <div style={styles.metaItem}>
                                <Star width={20} height={20} color="#FACC15" />
                                <span style={styles.rating}>{restaurant.rating}</span>
                                <span style={styles.reviewCount}>(200+ Reviews)</span>
                            </div>

                            <div style={styles.metaItem}>
                                <Clock width={20} height={20} color="#F97316" />
                                <span>{restaurant.deliveryTime} delivery</span>
                            </div>

                            <div style={styles.metaItem}>
                                <MapPin width={20} height={20} color="#F97316" />
                                <span>{restaurant.address}</span>
                            </div>
                        </div>
                    </div>

                    <div style={styles.dividerRow}>
                        <div style={styles.openStatus}>
                            <span style={styles.statusDot} />
                            <span style={styles.openText}>Open Now</span>
                            <span style={styles.closeTime}>
                                Closes at {restaurant.closingTime}
                            </span>
                        </div>
                    </div>
                </div>
            </header>

            {/* Menu Sections */}
            <section style={styles.contentGrid}>
                {/* Categories */}
                <aside style={styles.sidebar}>
                    <div style={styles.categoryBox}>
                        <h3 style={styles.categoryTitle}>Categories</h3>

                        {Array.from(
                            new Set(restaurant.menu.map((m) => m.category))
                        ).map((cat) => (
                            <button key={cat} style={styles.categoryButton}>
                                {cat}
                            </button>
                        ))}
                    </div>
                </aside>

                {/* Menu */}
                <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
                    {/* Search */}
                    <div style={styles.searchBox}>
                        <Search width={20} height={20} color="#9CA3AF" />
                        <input
                            type="text"
                            placeholder="Search for a dish..."
                            style={styles.searchInput}
                        />
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                        <h2 style={styles.sectionTitle}>Recommended</h2>

                        <div style={styles.menuGrid}>
                            {restaurant.menu.map((item) => {
                                const qty = getQuantity(item.id);

                                return (
                                    <div key={item.id} style={styles.menuCard}>
                                        <div style={styles.menuInfo}>
                                            <div>
                                                <h4 style={styles.menuName}>{item.name}</h4>
                                                <p style={styles.menuDescription}>
                                                    {item.description}
                                                </p>
                                            </div>

                                            <div style={styles.menuFooter}>
                                                <span style={styles.price}>
                                                    ${item.price.toFixed(2)}
                                                </span>

                                                {qty > 0 ? (
                                                    <div style={styles.quantityBox}>
                                                        <button
                                                            onClick={() => updateQuantity(item.id, -1)}
                                                            style={styles.quantityBtn}
                                                        >
                                                            <Plus
                                                                width={16}
                                                                height={16}
                                                                style={{ transform: "rotate(45deg)" }}
                                                            />
                                                        </button>

                                                        <span style={styles.quantityText}>{qty}</span>

                                                        <button
                                                            onClick={() => updateQuantity(item.id, 1)}
                                                            style={styles.quantityBtn}
                                                        >
                                                            <Plus width={16} height={16} />
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <button
                                                        onClick={() => addToCart(item, restaurant)}
                                                        style={styles.addButton}
                                                    >
                                                        <Plus width={20} height={20} />
                                                    </button>
                                                )}
                                            </div>
                                        </div>

                                        <div style={styles.menuImageWrapper}>
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                style={styles.menuImage}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );

}

export default Restaurant;