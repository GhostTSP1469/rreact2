import { BadgeIndianRupee, Leaf, Truck } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { features } from '@/data/foodData';

const icons = [Truck, Leaf, BadgeIndianRupee];

export function FeatureBar() {
  return (
    <section className="relative z-10 mx-auto -mt-10 mb-20 grid max-w-[1180px] grid-cols-3 gap-6 rounded-[13px] bg-white px-10 py-7 shadow-[0_6px_16px_rgba(35,35,35,0.18)] max-md:mx-5 max-md:grid-cols-1 max-sm:px-5">
      {features.map((feature, index) => {
        const Icon = icons[index];

        return (
          <Card className="rounded-none border-0 bg-transparent p-0 py-0 ring-0" key={feature.title}>
            <CardContent className="flex gap-5 px-0">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#fff0e9] text-[#ff4d0a]">
                <Icon size={22} />
              </span>
              <div>
                <b className="block text-2xl font-black text-[#242426]">{feature.title}</b>
                <p className="mt-1 text-sm leading-[1.45] text-[#8d8a90]">{feature.text}</p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </section>
  );
}
