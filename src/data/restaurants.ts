export interface MenuItem {
    id: string;
    name: string;
    description: string;
    price: number;
    category: string;
    isVeg: boolean;
}

export interface Restaurant {
    id: string;
    name: string;
    rating: number;
    cuisines: string[];
    priceLevel: string;
    imageUrl: string;
    deliveryTime: string;
    menu: MenuItem[];
}

export const restaurants: Restaurant[] = [
    {
        id: "1",
        name: "The Italian Trattoria",
        rating: 4.8,
        cuisines: ["Italian", "Pizza", "Pasta"],
        priceLevel: "$$$",
        imageUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200",
        deliveryTime: "30-40 min",
        menu: [
            { id: "1-1", name: "Margherita Pizza", description: "Classic tomato sauce, fresh mozzarella, and basil leaves.", price: 14.99, category: "Pizza", isVeg: true },
            { id: "1-2", name: "Pepperoni Pizza", description: "Layers of spicy pepperoni on rich tomato sauce.", price: 17.99, category: "Pizza", isVeg: false },
            { id: "1-3", name: "Pasta Carbonara", description: "Creamy egg sauce, pancetta, and parmesan.", price: 13.99, category: "Pasta", isVeg: false },
            { id: "1-4", name: "Spaghetti Arrabbiata", description: "Spicy garlic tomato sauce with chilies.", price: 12.99, category: "Pasta", isVeg: true },
            { id: "1-5", name: "Tiramisu", description: "Classic Italian dessert with espresso-soaked ladyfingers.", price: 7.99, category: "Dessert", isVeg: true },
            { id: "1-6", name: "Bruschetta", description: "Toasted bread with tomatoes, garlic, and basil.", price: 6.99, category: "Starter", isVeg: true },
        ],
    },
    {
        id: "2",
        name: "Sakura Sushi Bar",
        rating: 4.6,
        cuisines: ["Japanese", "Sushi"],
        priceLevel: "$$$$",
        imageUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1200",
        deliveryTime: "25-35 min",
        menu: [
            { id: "2-1", name: "Salmon Nigiri (2pc)", description: "Fresh Atlantic salmon over hand-pressed rice.", price: 8.99, category: "Nigiri", isVeg: false },
            { id: "2-2", name: "Tuna Roll (8pc)", description: "Fresh tuna, cucumber, and sesame.", price: 12.99, category: "Rolls", isVeg: false },
            { id: "2-3", name: "Dragon Roll (8pc)", description: "Shrimp tempura, avocado, and eel sauce.", price: 16.99, category: "Rolls", isVeg: false },
            { id: "2-4", name: "Avocado Roll (8pc)", description: "Fresh avocado and cucumber.", price: 9.99, category: "Rolls", isVeg: true },
            { id: "2-5", name: "Miso Soup", description: "Traditional dashi broth with tofu and wakame.", price: 3.99, category: "Soup", isVeg: true },
            { id: "2-6", name: "Edamame", description: "Steamed salted soybeans.", price: 4.99, category: "Starter", isVeg: true },
        ],
    },
    {
        id: "3",
        name: "Royal India Lounge",
        rating: 4.5,
        cuisines: ["Indian", "Curry", "Tandoori"],
        priceLevel: "$$",
        imageUrl: "https://images.unsplash.com/photo-1585932231552-198d75df7b9d?auto=format&fit=crop&q=80&w=1200",
        deliveryTime: "40-50 min",
        menu: [
            { id: "3-1", name: "Butter Chicken", description: "Tender chicken in a rich, creamy tomato sauce.", price: 15.99, category: "Mains", isVeg: false },
            { id: "3-2", name: "Paneer Tikka", description: "Grilled cottage cheese with spiced marinade.", price: 13.99, category: "Starters", isVeg: true },
            { id: "3-3", name: "Dal Makhani", description: "Slow-cooked black lentils with butter and cream.", price: 11.99, category: "Mains", isVeg: true },
            { id: "3-4", name: "Chicken Biryani", description: "Fragrant basmati rice with tender chicken and saffron.", price: 17.99, category: "Rice", isVeg: false },
            { id: "3-5", name: "Garlic Naan", description: "Leavened flatbread with garlic and butter, baked in tandoor.", price: 3.49, category: "Breads", isVeg: true },
            { id: "3-6", name: "Gulab Jamun", description: "Soft milk dumplings in rose-flavored sugar syrup.", price: 5.99, category: "Desserts", isVeg: true },
        ],
    },
    {
        id: "4",
        name: "Burger & Barrels",
        rating: 4.3,
        cuisines: ["American", "Burgers", "Shakes"],
        priceLevel: "$",
        imageUrl: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=1200",
        deliveryTime: "20-30 min",
        menu: [
            { id: "4-1", name: "Classic Smash Burger", description: "Double smash patty, American cheese, pickles, onion, mustard.", price: 10.99, category: "Burgers", isVeg: false },
            { id: "4-2", name: "BBQ Bacon Burger", description: "Crispy bacon, cheddar, smoky BBQ sauce, and rings.", price: 13.99, category: "Burgers", isVeg: false },
            { id: "4-3", name: "Veggie Burger", description: "Black bean patty, lettuce, tomato, and chipotle mayo.", price: 9.99, category: "Burgers", isVeg: true },
            { id: "4-4", name: "Crispy Fries", description: "Double-fried golden fries with sea salt.", price: 4.99, category: "Sides", isVeg: true },
            { id: "4-5", name: "Onion Rings", description: "Beer-battered rings with ranch dipping sauce.", price: 5.99, category: "Sides", isVeg: true },
            { id: "4-6", name: "Vanilla Milkshake", description: "Thick, creamy shake with real vanilla ice cream.", price: 6.99, category: "Shakes", isVeg: true },
        ],
    },
    {
        id: "5",
        name: "Le Petit Bistro",
        rating: 4.9,
        cuisines: ["French", "Fine Dining"],
        priceLevel: "$$$$$",
        imageUrl: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1200",
        deliveryTime: "45-60 min",
        menu: [
            { id: "5-1", name: "French Onion Soup", description: "Caramelized onions in rich beef broth, topped with gruyère.", price: 12.99, category: "Starters", isVeg: false },
            { id: "5-2", name: "Escargots de Bourgogne", description: "Snails baked in garlic, parsley, and herb butter.", price: 16.99, category: "Starters", isVeg: false },
            { id: "5-3", name: "Duck Confit", description: "Slow-cooked duck leg with lentils and cherry reduction.", price: 34.99, category: "Mains", isVeg: false },
            { id: "5-4", name: "Ratatouille", description: "Provençal baked vegetables with herbs de Provence.", price: 22.99, category: "Mains", isVeg: true },
            { id: "5-5", name: "Crème Brûlée", description: "Silky custard with a caramelized sugar crust.", price: 9.99, category: "Desserts", isVeg: true },
            { id: "5-6", name: "Cheese Plate", description: "Selection of artisanal French cheeses with walnut bread.", price: 18.99, category: "Desserts", isVeg: true },
        ],
    },
    {
        id: "6",
        name: "El Mariachi Cantina",
        rating: 4.4,
        cuisines: ["Mexican", "Tacos", "Tequila"],
        priceLevel: "$$",
        imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1200",
        deliveryTime: "30-45 min",
        menu: [
            { id: "6-1", name: "Al Pastor Tacos (3pc)", description: "Marinated pork with pineapple, cilantro, and onion.", price: 11.99, category: "Tacos", isVeg: false },
            { id: "6-2", name: "Mushroom Tacos (3pc)", description: "Sautéed mushrooms with corn, avocado, and lime.", price: 10.99, category: "Tacos", isVeg: true },
            { id: "6-3", name: "Chicken Quesadilla", description: "Grilled chicken and melted cheese in a flour tortilla.", price: 12.99, category: "Mains", isVeg: false },
            { id: "6-4", name: "Guacamole & Chips", description: "Fresh avocado dip with salted tortilla chips.", price: 7.99, category: "Starters", isVeg: true },
            { id: "6-5", name: "Beef Nachos", description: "Loaded nachos with beef, cheese, jalapeños, and crema.", price: 13.99, category: "Starters", isVeg: false },
            { id: "6-6", name: "Churros con Chocolate", description: "Crispy churros with dark chocolate dipping sauce.", price: 6.99, category: "Desserts", isVeg: true },
        ],
    },
];
