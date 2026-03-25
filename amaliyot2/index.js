const productData = [
  {
    id: 1,
    title: "Loveseat Sofa",
    description: "Comfortable grey loveseat sofa for your living room.",
    discount: 50,
    price: "199.00",
    oldPrice: "400.00",
    new: true,
    Images: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1000&auto=format&fit=crop",
    rating: "5.0"
  },
  {
    id: 2,
    title: "Luxury Sofa",
    description: "Elegant light grey luxury sofa with tufted backrest.",
    discount: 50,
    price: "299.00",
    oldPrice: "500.00",
    new: true,
    Images: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=1000&auto=format&fit=crop",
    rating: "5.0"
  },
  {
    id: 3,
    title: "Table Lamp",
    description: "Modern minimalist table lamp for workspace.",
    discount: 50,
    price: "19.00",
    oldPrice: "38.00",
    new: true,
    Images: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=1000&auto=format&fit=crop",
    rating: "5.0"
  },
  {
    id: 4,
    title: "White Drawer unit",
    description: "Simple white 5-drawer unit for office storage.",
    discount: 50,
    price: "89.99",
    oldPrice: "179.98",
    new: true,
    Images: "https://images.unsplash.com/photo-1591129841117-3adfd313e34f?q=80&w=1000&auto=format&fit=crop",
    rating: "5.0"
  },
  {
    id: 5,
    title: "Black Tray table",
    description: "Versatile black metal tray table with foldable legs.",
    discount: 50,
    price: "19.99",
    oldPrice: "39.98",
    new: true,
    Images: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?q=80&w=1000&auto=format&fit=crop",
    rating: "5.0"
  },
  {
    id: 6,
    title: "Lamp",
    description: "Classic tripod floor lamp with white shade.",
    discount: 50,
    price: "39.00",
    oldPrice: "78.00",
    new: true,
    Images: "https://images.unsplash.com/photo-1513506491741-11b4a2032b83?q=80&w=1000&auto=format&fit=crop",
    rating: "5.0"
  },
  {
    id: 7,
    title: "Light Beige Pillow",
    description: "Soft and decorative light beige square pillow.",
    discount: 50,
    price: "3.99",
    oldPrice: "7.98",
    new: true,
    Images: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=1000&auto=format&fit=crop",
    rating: "5.0"
  },
  {
    id: 8,
    title: "Table Lamp",
    description: "Ribbed glass table lamp with gold base.",
    discount: 50,
    price: "39.99",
    oldPrice: "79.98",
    new: true,
    Images: "https://images.unsplash.com/photo-1534073828943-f801091bb18c?q=80&w=1000&auto=format&fit=crop",
    rating: "5.0"
  },
  {
    id: 9,
    title: "Bamboo Basket",
    description: "Eco-friendly handwoven bamboo storage basket.",
    discount: 50,
    price: "9.99",
    oldPrice: "19.98",
    new: true,
    Images: "https://images.unsplash.com/photo-1544457070-4cd773b4d71e?q=80&w=1000&auto=format&fit=crop",
    rating: "5.0"
  }
];

const container = document.querySelector("#product-container > div.grid");
const searchInput = document.querySelector("#search")

const renderProducts = (data) => {
  container.innerHTML = "";


  data.forEach((item) => {
    const badgetHtml = () => {
      if (item.new) {
        return `<div class="w-[67px] h-[24px] flex items-center justify-center text-black font-[600] text-[16px] absolute rounded-[5px] right-[185px] top-5  bg-[#FFFFFF] z-10">New</div>`;
      } else if (item.discount) {
        return `<div class="w-12 h-12 flex items-center justify-center text-white absolute right-5 top-5 bg-red-400 text-[10px] z-10">-${item.discount}%</div>`;
      } 
    };


    container.innerHTML += `
    <div class="w-full rounded-lg overflow-hidden shadow-lg shadow-xl hover:shadow-xl transition-shadow cursor-pointer">
      <div class="w-full h-[250px] relative border-b">
        ${badgetHtml()}
        <img src=${item.Images} alt="${item.title}" class="w-full h-full object-cover">
      </div>
      <div class="w-full flex flex-col p-4">
        <h2 class="font-bold text-lg ">${item.title}</h2>
        <p class="text-gray-400 text-sm h-10 overflow-hidden">${item.description}</p>
      </div>
      <div class="w-full flex justify-between items-center p-4 pt-0">
        <h3 class="font-bold ">$${item.price}</h3>
        <del class="text-gray-400 text-sm">$${item.oldPrice}</del>
      </div>
    </div>`;
  });
};


renderProducts(productData);

searchInput.addEventListener('input', (e) => {

  const value = e.target.value.toLowerCase();

  const filtered = productData.filter((item) =>
    item.title.toLowerCase().includes(value)
  );
renderProducts(filtered);
});