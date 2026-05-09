import { categories } from '@/data/foodData';

export function CategoryStrip() {
  return (
    <div className="mb-[70px] flex gap-[70px] overflow-hidden whitespace-nowrap bg-[#fff0e9] py-[22px]">
      {categories.map((item) => (
        <span className="text-2xl font-black text-[#ff4d0a]" key={item}>
          * {item}
        </span>
      ))}
    </div>
  );
}
