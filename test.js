let products = [
  {
    id: "P01",
    name: "Laptop MacBook Pro M3",
    price: 2000,
    category: "Laptop",
    inStock: true,
  },
  {
    id: "P02",
    name: "Chuột không dây Logitech",
    price: 45,
    category: "Phụ kiện",
    inStock: true,
  },
  {
    id: "P03",
    name: "Ban phím Cơ Keychron",
    price: 95,
    category: "Phụ kiện",
    inStock: false,
  },
  {
    id: "P04",
    name: "Man hinh Dell UltraSharp",
    price: 450,
    category: "Man hinh",
    inStock: true,
  },
  {
    id: "P05",
    name: "Tai nghe Sony WH-1000XM5",
    price: 350,
    category: "Phụ kiện",
    inStock: true,
  },
];

// Lọc và sắp xếp danh sách ưu tiên
const productFilter = (products) => {
  return products
    .filter((product) => product["inStock"])
    .sort((a, b) => b["price"] - a["price"]);
};
console.table(productFilter(products));

// Trích xuất thông tin theo điều kiện
const productSearch = (products) => {
  return products
    .filter((product) => product["category"] === "Phụ kiện")
    .map((product) => product["name"]);
};
console.log(productFilter(products, "Phụ kiện"));

// Thống kê tổng giá trị tài sản trong kho
const productSum = (products) => {
  return products.filter((product) => product["inStock"]);
};
