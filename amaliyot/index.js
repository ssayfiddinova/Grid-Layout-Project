const productData = [
  {
    id: 1,
    title: "Classic White T-Shirt",
    description: "Premium cotton white t-shirt for daily comfort and style.",
    discount: 10,
    price: "25.00",
    oldPrice: "27.77",
    new: true,
    Images: "https://i.pinimg.com/736x/cd/6b/af/cd6baf2c6f70b56f1e4e17e21d1b6f68.jpg",
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Black"],
    rating: "4.8"
  },
  {
    id: 2,
    title: "Denim Jacket",
    description: "Vintage style denim jacket with high-quality buttons.",
    discount: 15,
    price: "85.00",
    oldPrice: "100.00",
    new: false,
    Images: "https://avatars.mds.yandex.net/get-mpic/4397771/img_id7516880099411629837.jpeg/orig",
    sizes: ["M", "L", "XL"],
    colors: ["Blue", "Light Blue"],
    rating: "4.5"
  },
  {
    id: 3,
    title: "Running Sneakers",
    description: "Lightweight and breathable sneakers for professional runners.",
    discount: 20,
    price: "120.00",
    oldPrice: "150.00",
    new: true,
    Images: "https://avatars.mds.yandex.net/get-mpic/4447382/img_id723233810237583605.jpeg/orig",
    sizes: ["40", "41", "42", "43"],
    colors: ["Grey", "Black", "Red"],
    rating: "4.9"
  },
  {
    id: 4,
    title: "Leather Backpack",
    description: "Spacious leather backpack for laptops and travel essentials.",
    discount: 5,
    price: "95.00",
    oldPrice: "100.00",
    new: false,
    Images: "https://avatars.mds.yandex.net/get-mpic/1862930/img_id7098762550189871589.jpeg/orig",
    sizes: ["One Size"],
    colors: ["Brown", "Black"],
    rating: "4.7"
  },
  {
    id: 5,
    title: "Winter Parka",
    description: "Heavy-duty waterproof winter parka with faux fur hood.",
    discount: 30,
    price: "175.00",
    oldPrice: "250.00",
    new: false,
    Images: "https://avatars.mds.yandex.net/get-mpic/1539903/img_id5510620613271701509.jpeg/orig",
    sizes: ["L", "XL", "XXL"],
    colors: ["Olive", "Black", "Navy"],
    rating: "4.6"
  },
  {
    id: 6,
    title: "Smart Watch Elite",
    description: "Next-gen smart watch with health tracking and GPS.",
    discount: 0,
    price: "299.00",
    oldPrice: "299.00",
    new: true,
    Images: "https://avatars.mds.yandex.net/get-mpic/4345151/img_id5452331557021151608.jpeg/orig",
    sizes: ["44mm"],
    colors: ["Silver", "Space Gray"],
    rating: "5.0"
  },
  {
    id: 7,
    title: "Canvas Slip-Ons",
    description: "Easy-to-wear casual canvas shoes for summer vibes.",
    discount: 12,
    price: "44.00",
    oldPrice: "50.00",
    new: true,
    Images: "https://avatars.mds.yandex.net/get-mpic/5236054/img_id5367610317377544031.jpeg/orig",
    sizes: ["38", "39", "40", "41"],
    colors: ["White", "Beige"],
    rating: "4.4"
  },
  {
    id: 8,
    title: "Woolen Scarf",
    description: "Soft and warm wool scarf for the autumn season.",
    discount: 8,
    price: "22.00",
    oldPrice: "24.00",
    new: false,
    Images: "https://avatars.mds.yandex.net/get-mpic/4367383/img_id1855666994793282216.jpeg/orig",
    sizes: ["Free Size"],
    colors: ["Grey", "Maroon"],
    rating: "4.3"
  },
  {
    id: 9,
    title: "Polarized Sunglasses",
    description: "High-protection polarized lenses with stylish frames.",
    discount: 25,
    price: "60.00",
    oldPrice: "80.00",
    new: true,
    Images: "https://avatars.mds.yandex.net/get-mpic/4034339/img_id2837330836594248744.jpeg/orig",
    sizes: ["Standard"],
    colors: ["Black", "Tortoise"],
    rating: "4.9"
  },
  {
    id: 10,
    title: "Cotton Chinos",
    description: "Comfortable slim-fit chinos for office and events.",
    discount: 10,
    price: "54.00",
    oldPrice: "60.00",
    new: false,
    Images: "https://avatars.mds.yandex.net/get-mpic/1925340/img_id5517174620021437172.jpeg/orig",
    sizes: ["30", "32", "34", "36"],
    colors: ["Khaki", "Navy"],
    rating: "4.7"
  },
  {
    id: 11,
    title: "Yoga Mat Pro",
    description: "Non-slip eco-friendly yoga mat for home workouts.",
    discount: 15,
    price: "35.00",
    oldPrice: "41.00",
    new: true,
    Images: "https://avatars.mds.yandex.net/get-mpic/4351363/img_id5347209930740924976.jpeg/orig",
    sizes: ["6mm"],
    colors: ["Purple", "Green"],
    rating: "4.8"
  },
  {
    id: 12,
    title: "Casual Hoodie",
    description: "Warm fleece-lined hoodie with a minimalist design.",
    discount: 5,
    price: "48.00",
    oldPrice: "50.50",
    new: false,
    Images: "https://avatars.mds.yandex.net/get-mpic/5278453/img_id7456743907086055523.jpeg/orig",
    sizes: ["S", "M", "L"],
    colors: ["Heather Grey", "Charcoal"],
    rating: "4.6"
  }
];


const container = document.querySelector("#product-container > div.grid");
const searchInput = document.querySelector('input');



const renderProducts = (data) => {
  container.innerHTML = "";


  data.forEach((item) => {
    const badgetHtml = () => {
      if (item.new) {
        return `<div class="w-12 h-12 flex items-center justify-center text-white absolute right-5 top-5 rounded-full bg-green-400 text-[10px] z-10">New</div>`;
      } else if (item.discount) {
        return `<div class="w-12 h-12 flex items-center justify-center text-white absolute right-5 top-5 rounded-full bg-red-400 text-[10px] z-10">-${item.discount}%</div>`;
      }
      return "";
    };


    container.innerHTML += `
    <div class="w-full rounded-lg overflow-hidden shadow-lg shadow-[#537D5D] hover:shadow-xl transition-shadow border-1 border-[#537D5D] cursor-pointer">
      <div class="w-full h-[250px] relative border-b">
        ${badgetHtml()}
        <img src=${item.Images} alt="${item.title}" class="w-full h-full object-cover">
      </div>
      <div class="w-full flex flex-col p-4">
        <h2 class="font-bold text-lg ">${item.title}</h2>
        <p class="text-gray-400 text-sm h-10 overflow-hidden">${item.description}</p>
      </div>
      <div class="w-full flex justify-between items-center p-4 pt-0">
        <h3 class="font-bold text-[#537D5D]">${item.price} UZS</h3>
        <del class="text-gray-400 text-sm">${item.oldPrice} UZS</del>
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