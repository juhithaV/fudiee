
import React from 'react';
import { Link } from 'react-router-dom';
import { Restaurant } from '../../model/Restaurant';
import { Star, Clock } from 'lucide-react';


const RestaurantCard = ({ restaurant }) => {
  const styles = {
    link: {
      display: 'block',
      width: '100%',
      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
      borderRadius: '1rem'
    },
    card: {
      backgroundColor: 'white',
      borderRadius: '1.25rem',
      overflow: 'hidden',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
      border: '1px solid transparent',
      transition: 'all 0.3s ease',
      transform: 'translateY(0)',
      cursor: 'pointer',
    },
    cardHover: {
      border: '1px solid #f97316', // Orange hover border
      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)', // Hover shadow
      transform: 'translateY(-4px)', // Hover translate
    },
    imageContainer: {
      position: 'relative',
      height: '12rem',
      overflow: 'hidden',
    },
    image: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      transition: 'transform 0.5s ease',
    },
    imageHover: {
      transform: 'scale(1.05)',
    },
    overlay: {
      position: 'absolute',
      top: '0.75rem',
      left: '0.75rem',
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      backdropFilter: 'blur(10px)',
      padding: '0.25rem 0.5rem',
      borderRadius: '0.75rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.25rem',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
    },
    rating: {
      fontSize: '0.75rem',
      fontWeight: 'bold',
    },
    timeOverlay: {
      position: 'absolute',
      bottom: '0.75rem',
      right: '0.75rem',
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      backdropFilter: 'blur(10px)',
      padding: '0.25rem 0.5rem',
      borderRadius: '0.75rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.25rem',
      color: 'white',
    },
    timeText: {
      fontSize: '0.625rem',
      fontWeight: 'bold',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
    },
    contentContainer: {
      padding: '1rem',
    },
    title: {
      fontSize: '1.25rem',
      fontWeight: 'bold',
      color: '#4b5563',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      transition: 'color 0.3s ease',
    },
    titleHover: {
      color: '#f97316', // Orange on hover
    },
    description: {
      fontSize: '0.875rem',
      color: '#6b7280',
      marginTop: '0.5rem',
      display: '-webkit-box',
      WebkitLineClamp: 1,
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden',
    },
    bottomSection: {
      marginTop: '1rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    category: {
      fontSize: '0.75rem',
      fontWeight: '500',
      padding: '0.25rem 0.5rem',
      backgroundColor: '#f3f4f6',
      color: '#4b5563',
      borderRadius: '9999px',
    },
    viewMenu: {
      fontSize: '0.75rem',
      color: '#f97316',
      fontWeight: 'bold',
      cursor: 'pointer',
    },
  };

  return (
    <Link to={`/rest/${restaurant.id}`} style={styles.link}>
      <div
        style={styles.card}
        onMouseEnter={(e) => (e.currentTarget.style = { ...styles.card, ...styles.cardHover })}
        onMouseLeave={(e) => (e.currentTarget.style = styles.card)}
      >
        <div style={styles.imageContainer}>
          <img
            src={restaurant.image}
            alt={restaurant.name}
            style={styles.image}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          />
          <div style={styles.overlay}>
            <Star className="w-3.5 h-3.5 text-yellow-500 fill-current" />
            <span style={styles.rating}>{restaurant.rating}</span>
          </div>
          <div style={styles.timeOverlay}>
            <Clock className="w-3.5 h-3.5" />
            <span style={styles.timeText}>{restaurant.deliveryTime}</span>
          </div>
        </div>

        <div style={styles.contentContainer}>
          <h3
            style={{ ...styles.title, ...styles.titleHover }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#f97316')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#4b5563')}
          >
            {restaurant.name}
          </h3>
          <p style={styles.description}>
            {restaurant.description}
          </p>
          <div style={styles.bottomSection}>
            <span style={styles.category}>
              {restaurant.menu[0]?.category || 'Various'}
            </span>
            <span style={styles.viewMenu}>View Menu &rarr;</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default RestaurantCard;