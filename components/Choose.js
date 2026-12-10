
export default function Choose() {
  const menuItems = [
    { name: "Dog" },
    { name: "Cat" },
    { name: "Small Pet" },
    { name: "Bird" },
    { name: "Brands" },
    { name: "Promo Codes" },
    { name: "The Hut Journals" },
  ];

  return (
    <div className="w-full px-10 sm:px-10 md:px-12 lg:px-20 xl:px-24">
      <nav>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:flex lg:items-center lg:justify-between gap-3 lg:gap-6 text-third">
          {menuItems.map((item) => (
            <div key={item.name}>
              <button
                type="button"
                className="w-full flex items-center justify-center gap-2 whitespace-nowrap rounded-lg px-3 py-3 sm:px-2 lg:px-3 lg:py-2 hover:bg-secondary transition cursor-pointer"
              >
                <span className="text-sm sm:text-base font-medium">
                  {item.name}
                </span>
              </button>
            </div>
          ))}
        </div>
      </nav>
    </div>
  );
}