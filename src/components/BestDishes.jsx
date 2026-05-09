import { Button } from '@/components/ui/button';
import { foodItems } from '@/data/foodData';

export function BestDishes() {
  return (
    <section className="mx-auto max-w-[1180px] pb-20 max-md:px-5">
      <div className="flex items-center justify-between gap-8 max-md:flex-col max-md:items-start">
        <h2 className="text-[40px] font-black leading-[1.12] text-[#242426] max-sm:text-[30px]">
          Our <span className="text-[#ff4d0a]">Best Delivered</span>
          <br />
          Indian Dish
        </h2>
        <p className="max-w-[380px] text-sm leading-[1.45] text-[#8d8a90]">
          It&apos;s not just about bringing you good food from restaurants, we deliver your experience.
        </p>
      </div>

      <div className="mt-[60px] grid grid-cols-3 gap-[70px] max-md:grid-cols-1">
        {foodItems.map((food) => (
          <div className="text-center" key={food.title}>
            <div className="mx-auto flex size-[174px] items-center justify-center rounded-full border-4 border-dashed border-[#ff4d0a]">
              <img alt={food.title} className="size-[130px] rounded-full object-cover" src={food.img} />
            </div>
            <h3 className="mx-auto mb-2 mt-6 max-w-[210px] text-lg font-black text-[#242426]">{food.title}</h3>
            <Button className="h-auto bg-transparent p-0 font-black text-[#ff4d0a] hover:bg-transparent" variant="ghost">
              Order Now &gt;
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
}
