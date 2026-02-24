import { useState, useEffect } from "react";


function Category() {

    const [categoryItems, setCategoryItems] = useState([]);

    // useEffect(() => {
    //     setCategoryItems([
    //         {
    //             id: 1,
    //             name: "Burger",
    //             description: "Juicy grilled beef patty with cheese",
    //             price: "$8.99",
    //             image: "https://images.pexels.com/photos/10922925/pexels-photo-10922925.jpeg"
    //         },
    //         {
    //             id: 2,
    //             name: "Pizza",
    //             description: "Cheesy and crispy thin crust with pepperoni",
    //             price: "$12.99",
    //             image: "https://via.placeholder.com/150"
    //         },
    //         {
    //             id: 3,
    //             name: "Pasta",
    //             description: "Creamy pasta with garlic and parmesan",
    //             price: "$10.49",
    //             image: "https://via.placeholder.com/150"
    //         }
    //     ]);
    //     // const getItems = () => {
    //     //     try {
    //     //         const category = CategoryService.getCategory();
    //     //         setCategoryItems(category);
    //     //         console.log(categoryItems);
    //     //     }
    //     //     catch(e){
    //     //         console.log("Data was not fetched");

    //     //     }
    //     // }

    // })

    const categoryStyles = {
        category: {
            paddingLeft: "50px",
        },
        circleCard: {

        },
        image: {
            width: "125px",
            height: "125px",
            borderRadius: "50%",
        },
        title :{
            display : "flex",
            justifyContent: "center",
        }
    }


    return (
        <>
            <div className="category" style={categoryStyles.category}>
                {categoryItems.map(item => (
                    <div className="circleCard" style={categoryStyles.circleCard}>
                        <img src={item.image} alt={item.description} style={categoryStyles.image}/>
                        <div style={categoryStyles.title}>{item.name}</div>
                    </div>
                ))}
            </div>
            
        </>
    )

}

export default Category;