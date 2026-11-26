import type { MenuData, MenuItem } from "@/types/menu";

const createItem = (
  id: string,
  name: string,
  description: string,
  priceLabel: string,
  categoryId: string,
  sortOrder: number,
  isFeatured = false,
): MenuItem => ({
  id,
  name,
  description,
  priceLabel,
  categoryId,
  isAvailable: true,
  isFeatured,
  sortOrder,
});

export const initialMenu: MenuData = {
  categories: [
    {
      id: "pizza",
      name: "Stone Oven Pizza",
      slug: "pizza",
      description: "From the heart of the stone oven.",
      sortOrder: 1,
      isActive: true,
    },
    {
      id: "shawarma",
      name: "Original Anatolian Shawarma",
      slug: "shawarma",
      description: "Meetpoint's Anatolian shawarma selection.",
      sortOrder: 2,
      isActive: true,
    },
    {
      id: "grill",
      name: "From the Grill",
      slug: "grill",
      description: "Kebabs, grilled meats, wings and sharing platters.",
      sortOrder: 3,
      isActive: true,
    },
    {
      id: "seafood",
      name: "From the Ocean",
      slug: "seafood",
      description: "Seafood favourites and prawns pizza.",
      sortOrder: 4,
      isActive: true,
    },
    {
      id: "breakfast",
      name: "Breakfast",
      slug: "breakfast",
      description: "Turkish and British breakfast favourites.",
      sortOrder: 5,
      isActive: true,
    },
    {
      id: "burgers",
      name: "Burgers",
      slug: "burgers",
      description: "Meetpoint burgers served with fries.",
      sortOrder: 6,
      isActive: true,
    },
    {
      id: "kids",
      name: "Kids Corner",
      slug: "kids-corner",
      description: "Three-in-one fun for younger guests.",
      sortOrder: 7,
      isActive: true,
    },
    {
      id: "sides",
      name: "Add-ons & Sides",
      slug: "sides",
      description: "Extras and sides to complete your meal.",
      sortOrder: 8,
      isActive: true,
    },
    {
      id: "desserts",
      name: "Ice Cream",
      slug: "ice-cream",
      description: "Ice cream scoops and flavours.",
      sortOrder: 9,
      isActive: true,
    },
    {
      id: "coffee",
      name: "Coffee Corner",
      slug: "coffee",
      description: "Coffee, chocolate and hot drinks.",
      sortOrder: 10,
      isActive: true,
    },
    {
      id: "tea",
      name: "Meetpoint Teas",
      slug: "tea",
      description: "Traditional and flavoured teas.",
      sortOrder: 11,
      isActive: true,
    },
    {
      id: "soft-drinks",
      name: "Getting Cold",
      slug: "soft-drinks",
      description: "Soft drinks and bottled water.",
      sortOrder: 12,
      isActive: true,
    },
    {
      id: "juices",
      name: "Fresh Juices",
      slug: "fresh-juices",
      description: "Fresh juice selections.",
      sortOrder: 13,
      isActive: true,
    },
    {
      id: "mocktails",
      name: "Mocktails",
      slug: "mocktails",
      description: "Refreshing non-alcoholic drinks.",
      sortOrder: 14,
      isActive: true,
    },
    {
      id: "iced-tea",
      name: "Iced Tea",
      slug: "iced-tea",
      description: "Chilled tea selections.",
      sortOrder: 15,
      isActive: true,
    },
    {
      id: "slushes",
      name: "Slushes",
      slug: "slushes",
      description: "Fruit-flavoured slushes.",
      sortOrder: 16,
      isActive: true,
    },
    {
      id: "smoothies",
      name: "Smoothies",
      slug: "smoothies",
      description: "Fruit smoothies and blends.",
      sortOrder: 17,
      isActive: true,
    },
  ],

  items: [
    // --------------------------------------------------
    // STONE OVEN PIZZA
    // --------------------------------------------------

    createItem(
      "pizza-margherita",
      "Margherita",
      "Tomato sauce, mozzarella and basil.",
      "Medium: KES 695 | Large: KES 795",
      "pizza",
      1,
      true,
    ),
    createItem(
      "pizza-hawaiian",
      "Hawaiian",
      "Tomato sauce, mozzarella, pineapple and beef salami.",
      "Medium: KES 865 | Large: KES 965",
      "pizza",
      2,
    ),
    createItem(
      "pizza-diavola",
      "Diavola",
      "Mozzarella and spicy beef salami.",
      "Medium: KES 865 | Large: KES 965",
      "pizza",
      3,
    ),
    createItem(
      "pizza-funghi",
      "Funghi",
      "Mozzarella, tomato sauce and mushrooms.",
      "Medium: KES 895 | Large: KES 995",
      "pizza",
      4,
    ),
    createItem(
      "pizza-veggie",
      "Veggie",
      "Tomato sauce, mozzarella and fresh seasoned vegetables.",
      "Medium: KES 865 | Large: KES 965",
      "pizza",
      5,
    ),
    createItem(
      "pizza-tikka",
      "Tikka",
      "Tomato sauce, mozzarella, shawarma and onions.",
      "Medium: KES 895 | Large: KES 995",
      "pizza",
      6,
    ),
    createItem(
      "pizza-periperi",
      "Periperi",
      "Tomato sauce, mozzarella, chicken, red and green chilli.",
      "Medium: KES 895 | Large: KES 995",
      "pizza",
      7,
    ),
    createItem(
      "pizza-tbone",
      "T-Bone Steak Pizza",
      "Tomato sauce, mozzarella and beef.",
      "Medium: KES 995 | Large: KES 1,095",
      "pizza",
      8,
    ),
    createItem(
      "pizza-prawns",
      "Prawns Pizza",
      "Tomato sauce, mozzarella and prawns.",
      "Medium: KES 1,095 | Large: KES 1,195",
      "pizza",
      9,
      true,
    ),

    // --------------------------------------------------
    // ORIGINAL ANATOLIAN SHAWARMA
    // --------------------------------------------------

    createItem(
      "shawarma-medium",
      "Medium Shawarma Roll",
      "Chicken shawarma, daily fresh salad, bread and homemade sauce.",
      "KES 495",
      "shawarma",
      1,
      true,
    ),
    createItem(
      "shawarma-large",
      "Large Shawarma Roll",
      "Chicken shawarma, daily fresh salad, bread and homemade sauce.",
      "KES 595",
      "shawarma",
      2,
    ),
    createItem(
      "shawarma-xl",
      "X-Large Shawarma Roll",
      "Chicken shawarma, daily fresh salad, bread and homemade sauce.",
      "KES 675",
      "shawarma",
      3,
    ),
    createItem(
      "shawarma-special",
      "XX-Large Meetpoint's Special",
      "Chicken shawarma, daily fresh salad, fries and homemade garlic sauce.",
      "KES 845",
      "shawarma",
      4,
      true,
    ),
    createItem(
      "shawarma-anatolian-xl",
      "X-Large Anatolian Shawarma",
      "Daily fresh salad and fries.",
      "KES 795",
      "shawarma",
      5,
    ),
    createItem(
      "shawarma-medium-combo",
      "Medium Shawarma Meal",
      "Medium shawarma roll, fries and soda or fresh juice.",
      "With soda: KES 745 | With fresh juice: KES 795",
      "shawarma",
      6,
    ),
    createItem(
      "shawarma-large-combo",
      "Large Shawarma Meal",
      "Large shawarma roll, fries and soda or fresh juice.",
      "With soda: KES 845 | With fresh juice: KES 895",
      "shawarma",
      7,
    ),
    createItem(
      "shawarma-xl-combo",
      "Extra Large Shawarma Meal",
      "Extra large shawarma roll, fries and soda or fresh juice.",
      "With soda: KES 925 | With fresh juice: KES 975",
      "shawarma",
      8,
    ),

    // --------------------------------------------------
    // FROM THE GRILL
    // --------------------------------------------------

    createItem(
      "grill-kebab",
      "Anatolian Kebab Plate",
      "Special: 2 pieces beef kebab, bread and daily fresh salad.",
      "KES 1,245",
      "grill",
      1,
      true,
    ),
    createItem(
      "grill-mix",
      "Anatolian Mix Grill",
      "Beef kebab, chicken skewers, 4 pieces wings, fries, bread and daily fresh salad with homemade sauce.",
      "KES 1,495",
      "grill",
      2,
      true,
    ),
    createItem(
      "grill-sharing",
      "Sharing Platter (For 3–4)",
      "2 Adana kebabs, shawarma slices, 2 chicken stick skewers, 2 fries, bread and salad.",
      "KES 2,590",
      "grill",
      3,
    ),
    createItem(
      "grill-lamb",
      "Lamb Skewers",
      "2 pieces of lamb sticks, fries, salad and bread.",
      "KES 1,245",
      "grill",
      4,
    ),
    createItem(
      "grill-wings-6",
      "6 Grilled Wings",
      "6 grilled wings served with fries.",
      "KES 795",
      "grill",
      5,
    ),
    createItem(
      "grill-wings-8",
      "8 Grilled Wings",
      "8 grilled wings served with fries.",
      "KES 895",
      "grill",
      6,
    ),
    createItem(
      "grill-wings-20",
      "Wings to Fly",
      "20 pieces of grilled wings and fries.",
      "KES 1,595",
      "grill",
      7,
    ),
    createItem(
      "grill-chicken-chops",
      "Chicken Chops",
      "2 grilled chops served with fries.",
      "KES 995",
      "grill",
      8,
    ),
    createItem(
      "grill-skewers",
      "Skewers",
      "2 stick skewers served with fries.",
      "KES 995",
      "grill",
      9,
    ),

    // --------------------------------------------------
    // FROM THE OCEAN
    // --------------------------------------------------

    createItem(
      "seafood-prawns",
      "Anatolian Delight – Prawns",
      "Locally sourced prawns with garlic and butter sauce, greens and bread.",
      "KES 1,595",
      "seafood",
      1,
      true,
    ),
    createItem(
      "seafood-fish",
      "Anatolian Style Fish Fillet",
      "Nile perch.",
      "KES 1,195",
      "seafood",
      2,
    ),

    // --------------------------------------------------
    // BREAKFAST
    // --------------------------------------------------

    createItem(
      "breakfast-turkish",
      "Turkish Full Family Breakfast",
      "3 types of eggs, halloumi cheese, cheese plate, greens, olives, fries, butter, 3 jams, fruits, bread and 1 teapot of Turkish tea.",
      "KES 2,950 | KES 1,250 per person",
      "breakfast",
      1,
      true,
    ),
    createItem(
      "breakfast-british",
      "British Breakfast",
      "2 eggs, fries, sausages, jam and butter, with juice or any hot drink.",
      "KES 995",
      "breakfast",
      2,
      true,
    ),
    createItem(
      "breakfast-croissant",
      "Croissant and Jam",
      "",
      "KES 350",
      "breakfast",
      3,
    ),
    createItem("breakfast-muffin", "Muffin", "", "KES 220", "breakfast", 4),
    createItem(
      "breakfast-fruit-salad",
      "Fruit Salad",
      "",
      "KES 350",
      "breakfast",
      5,
    ),
    createItem(
      "breakfast-eggs-bread",
      "2 Eggs and Bread",
      "",
      "KES 495",
      "breakfast",
      6,
    ),

    // --------------------------------------------------
    // BURGERS
    // --------------------------------------------------

    createItem(
      "burger-beef",
      "Beef Burger + Fries",
      "",
      "KES 795",
      "burgers",
      1,
      true,
    ),
    createItem(
      "burger-double",
      "2 Beef Burgers + Fries",
      "",
      "KES 995",
      "burgers",
      2,
    ),
    createItem(
      "burger-smash",
      "Smash Burger + Fries",
      "Beef, cheese and homemade sauce.",
      "KES 895",
      "burgers",
      3,
    ),

    // --------------------------------------------------
    // KIDS CORNER
    // --------------------------------------------------

    createItem(
      "kids-wings",
      "2 Pieces Wings, Fries & Juice",
      "",
      "KES 545",
      "kids",
      1,
    ),
    createItem(
      "kids-shawarma",
      "Medium Shawarma, Fries & Soda / Juice",
      "Medium shawarma, fries and a 350ml soda or juice.",
      "KES 695",
      "kids",
      2,
    ),

    // --------------------------------------------------
    // ADD-ONS AND SIDES
    // --------------------------------------------------

    createItem("side-fries", "Fries", "", "KES 250", "sides", 1),
    createItem("side-bread", "Bread", "", "KES 90", "sides", 2),
    createItem("side-cheese", "Extra Cheese", "", "KES 150", "sides", 3),
    createItem("side-rice", "Rice", "", "KES 200", "sides", 4),
    createItem("side-salad", "Salad", "", "KES 250", "sides", 5),

    // --------------------------------------------------
    // ICE CREAM
    // --------------------------------------------------

    createItem(
      "dessert-ice-cream",
      "Ice Cream Scoop",
      "Available in vanilla, chocolate, cookies & cream, strawberry and salted caramel.",
      "KES 250 per scoop",
      "desserts",
      1,
      true,
    ),

    // --------------------------------------------------
    // COFFEE CORNER
    // --------------------------------------------------

    createItem(
      "coffee-espresso",
      "Espresso",
      "Single or double.",
      "Single: KES 190 | Double: KES 240",
      "coffee",
      1,
    ),
    createItem(
      "coffee-turkish",
      "Turkish Coffee",
      "",
      "KES 190",
      "coffee",
      2,
      true,
    ),
    createItem("coffee-latte", "Caffè Latte", "", "KES 250", "coffee", 3),
    createItem(
      "coffee-americano",
      "Americano Black",
      "",
      "KES 200",
      "coffee",
      4,
    ),
    createItem("coffee-white", "White Coffee", "", "KES 240", "coffee", 5),
    createItem("coffee-cappuccino", "Cappuccino", "", "KES 270", "coffee", 6),
    createItem("coffee-mochaccino", "Mochaccino", "", "KES 280", "coffee", 7),
    createItem(
      "coffee-milky-hot-chocolate",
      "Milky Hot Chocolate",
      "",
      "KES 280",
      "coffee",
      8,
    ),
    createItem(
      "coffee-strong-chocolate",
      "Strong Chocolate",
      "",
      "KES 280",
      "coffee",
      9,
    ),
    createItem(
      "coffee-hot-chocolate",
      "Hot Chocolate",
      "",
      "KES 250",
      "coffee",
      10,
    ),

    // --------------------------------------------------
    // MEETPOINT TEAS
    // --------------------------------------------------

    createItem("tea-turkish", "Turkish Tea", "", "KES 100", "tea", 1),
    createItem("tea-cardamom", "Cardamom Tea", "", "KES 230", "tea", 2),
    createItem("tea-earl-grey", "Earl Grey Tea", "", "KES 150", "tea", 3),
    createItem("tea-ginger", "Ginger Tea", "", "KES 150", "tea", 4),
    createItem("tea-masala", "Masala Tea", "", "KES 150", "tea", 5),
    createItem("tea-extra-milk", "Extra Milk", "", "KES 50", "tea", 6),

    // --------------------------------------------------
    // GETTING COLD – SOFT DRINKS
    // --------------------------------------------------

    createItem("drink-coke-350", "Coke 350ml", "", "KES 150", "soft-drinks", 1),
    createItem("drink-coke-500", "Coke 500ml", "", "KES 150", "soft-drinks", 2),
    createItem(
      "drink-black-currant-350",
      "Black Currant 350ml",
      "",
      "KES 150",
      "soft-drinks",
      3,
    ),
    createItem(
      "drink-black-currant-500",
      "Black Currant 500ml",
      "",
      "KES 180",
      "soft-drinks",
      4,
    ),
    createItem(
      "drink-fanta-350",
      "Fanta Orange 350ml",
      "",
      "KES 150",
      "soft-drinks",
      5,
    ),
    createItem(
      "drink-fanta-500",
      "Fanta Orange 500ml",
      "",
      "KES 180",
      "soft-drinks",
      6,
    ),
    createItem(
      "drink-sprite-350",
      "Sprite 350ml",
      "",
      "KES 150",
      "soft-drinks",
      7,
    ),
    createItem(
      "drink-sprite-500",
      "Sprite 500ml",
      "",
      "KES 180",
      "soft-drinks",
      8,
    ),
    createItem(
      "drink-water-500",
      "Still Water 500ml",
      "",
      "KES 120",
      "soft-drinks",
      9,
    ),
    createItem(
      "drink-water-1l",
      "Still Water 1L",
      "",
      "KES 170",
      "soft-drinks",
      10,
    ),
    createItem(
      "drink-sparkling-water",
      "Sparkling Water 1L",
      "",
      "KES 250",
      "soft-drinks",
      11,
    ),

    // --------------------------------------------------
    // FRESH JUICES
    // --------------------------------------------------

    createItem(
      "juice-pineapple-mint",
      "Pineapple Mint",
      "",
      "KES 290",
      "juices",
      1,
    ),
    createItem("juice-mango", "Mango Juice", "", "KES 290", "juices", 2),
    createItem("juice-passion", "Passion Juice", "", "KES 290", "juices", 3),
    createItem("juice-orange", "Orange Juice", "", "KES 290", "juices", 4),
    createItem(
      "juice-beetroot-watermelon",
      "Beetroot Watermelon",
      "",
      "KES 290",
      "juices",
      5,
    ),

    // --------------------------------------------------
    // MOCKTAILS
    // --------------------------------------------------

    createItem(
      "mocktail-plain-mojito",
      "Plain Mojito",
      "",
      "KES 400",
      "mocktails",
      1,
    ),
    createItem(
      "mocktail-watermelon",
      "Watermelon",
      "",
      "KES 400",
      "mocktails",
      2,
    ),
    createItem(
      "mocktail-pina-colada",
      "Piña Colada",
      "",
      "KES 460",
      "mocktails",
      3,
    ),
    createItem(
      "mocktail-arizona-sunset",
      "Arizona Sunset",
      "",
      "KES 400",
      "mocktails",
      4,
    ),
    createItem(
      "mocktail-after-glow",
      "After Glow",
      "",
      "KES 400",
      "mocktails",
      5,
    ),
    createItem(
      "mocktail-blue-lemonade",
      "Blue Lemonade",
      "",
      "KES 430",
      "mocktails",
      6,
    ),
    createItem(
      "mocktail-strawberry-lemonade",
      "Strawberry Lemonade",
      "",
      "KES 450",
      "mocktails",
      7,
    ),
    createItem(
      "mocktail-strawberry-daquiri",
      "Strawberry Daquiry",
      "",
      "KES 450",
      "mocktails",
      8,
    ),
    createItem(
      "mocktail-cold-dawa",
      "Cold Dawa",
      "",
      "KES 350",
      "mocktails",
      9,
    ),
    createItem(
      "mocktail-vimto-special",
      "Vimto Special",
      "",
      "KES 450",
      "mocktails",
      10,
    ),
    createItem(
      "mocktail-lemon-mint",
      "Lemon 'n Mint",
      "",
      "KES 450",
      "mocktails",
      11,
    ),
    createItem(
      "mocktail-pine-mint",
      "Pine 'n Mint",
      "",
      "KES 450",
      "mocktails",
      12,
    ),
    createItem(
      "mocktail-red-grape-mojito",
      "Red Grape Mojito",
      "",
      "KES 450",
      "mocktails",
      13,
    ),

    // --------------------------------------------------
    // ICED TEA
    // --------------------------------------------------

    createItem(
      "iced-tea-selection",
      "Iced Tea Selection",
      "Plain, hibiscus, lemon 'n lime, blueberry and raspberry.",
      "KES 350",
      "iced-tea",
      1,
    ),

    // --------------------------------------------------
    // SLUSHES
    // --------------------------------------------------

    createItem(
      "slushes-selection",
      "Fruit Slushes",
      "Mango, pineapple, lemon, passion, strawberry and tropical.",
      "KES 400",
      "slushes",
      1,
    ),

    // --------------------------------------------------
    // SMOOTHIES
    // --------------------------------------------------

    createItem(
      "smoothie-tropical",
      "Tropical Smoothie",
      "",
      "Price to confirm",
      "smoothies",
      1,
    ),
    createItem(
      "smoothie-mango",
      "Mango Smoothie",
      "",
      "Price to confirm",
      "smoothies",
      2,
    ),
    createItem(
      "smoothie-pineapple",
      "Pineapple Smoothie",
      "",
      "Price to confirm",
      "smoothies",
      3,
    ),
    createItem(
      "smoothie-strawberry",
      "Strawberry Smoothie",
      "",
      "Price to confirm",
      "smoothies",
      4,
    ),
    createItem(
      "smoothie-banana",
      "Banana Smoothie",
      "",
      "Price to confirm",
      "smoothies",
      5,
    ),
    createItem(
      "smoothie-strawberry-cream-cookie",
      "Strawberry Cream Cookie Smoothie",
      "",
      "Price to confirm",
      "smoothies",
      6,
    ),
    createItem(
      "smoothie-mango-banana",
      "Mango or Banana Smoothie",
      "",
      "KES 395",
      "smoothies",
      7,
    ),
  ],
};
