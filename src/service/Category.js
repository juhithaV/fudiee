

export const CategoryService = () => {

    const getCategory = () => {

        const items = [
            {
                id: 1,
                name: "Burger",
                description: "Juicy grilled beef patty with cheese",
                price: "$8.99",
                image: "https://via.placeholder.com/150"
            },
            {
                id: 2,
                name: "Pizza",
                description: "Cheesy and crispy thin crust with pepperoni",
                price: "$12.99",
                image: "https://via.placeholder.com/150"
            },
            {
                id: 3,
                name: "Pasta",
                description: "Creamy pasta with garlic and parmesan",
                price: "$10.49",
                image: "https://via.placeholder.com/150"
            }
        ];

        return items;

    }

}
