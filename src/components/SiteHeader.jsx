import { Button } from '@/components/ui/button';
import { navLinks } from '@/data/foodData';
import { Logo } from './Logo';

export function SiteHeader({ onAddDish }) {
  return (
    <header className="bg-[#fff0e9] px-[7%] pb-24 pt-7 max-sm:px-5" id="home">
      <nav className="mx-auto flex max-w-[1180px] items-center justify-between">
        <Logo />

        <div className="hidden gap-9 md:flex">
          {navLinks.map((link, index) => (
            <a
              className={`text-sm font-bold no-underline ${index === 0 ? 'text-[#222]' : 'text-[#69666b]'}`}
              href={link.href}
              key={link.href}
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>

      <section className="mx-auto mt-[70px] flex max-w-[1180px] items-center justify-between gap-[60px] max-md:flex-col max-md:items-start">
        <div>
          <h1 className="mb-7 text-5xl font-black leading-[1.22] text-[#242426] max-sm:text-[34px]">
            <span className="text-[#ff4d0a]">Quick</span> and <span className="text-[#ff4d0a]">Tasty</span>
            <br />
            <span className="text-[#ff4d0a]">Food Delivered</span> with a
            <br />
            <span className="text-[#ff4d0a]">Dash of</span> Speed
          </h1>

          <div className="flex flex-wrap gap-4">
            <Button
              className="h-[42px] min-w-40 rounded-full bg-[#ff6b2b] text-sm font-black text-white hover:bg-[#ed5c1f]"
              onClick={onAddDish}
              type="button"
            >
              Order Now
            </Button>
            <Button
              asChild
              className="h-[42px] min-w-40 rounded-full border-2 border-[#ff6b2b] bg-white text-sm font-black text-[#ff4d0a] hover:bg-[#fff6f1] hover:text-[#ff4d0a]"
              variant="outline"
            >
              <a href="#menu">Track Order</a>
            </Button>
          </div>
        </div>

        <img
          alt="Indian food thali"
          className="h-[390px] max-w-[44vw] object-contain max-md:max-w-full max-sm:h-auto"
          src="/assets/hero-thali.png"
        />
      </section>
    </header>
  );
}
