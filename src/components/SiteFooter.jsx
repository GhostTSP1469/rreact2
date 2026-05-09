import { Logo } from './Logo';

const footerColumns = [
  {
    title: 'Menu',
    items: ['Home', 'Offers', 'Service', 'About Us'],
  },
  {
    title: 'Information',
    items: ['Menu', 'Quality', 'Make A Choice', 'Fast Delivery'],
  },
  {
    title: 'Contact',
    items: ['+123456789', 'info@fooddash.com', '12, Maharashtra, Indian'],
  },
];

export function SiteFooter() {
  return (
    <footer
      className="grid grid-cols-[2fr_1fr_1.25fr_1.25fr] gap-10 border-t-2 border-dashed border-[#ff6b2b] bg-[#fff0e9] px-[7%] py-14 max-md:grid-cols-1"
      id="contact"
    >
      <div>
        <Logo />
        <p className="mt-5 text-sm leading-[1.45] text-[#8d8a90]">Food Dash (c) 2026 All Rights Reserved</p>
      </div>

      {footerColumns.map((column) => (
        <div key={column.title}>
          <h3 className="mb-5 text-2xl font-black text-[#ff4d0a]">{column.title}</h3>
          <div className="grid gap-2">
            {column.items.map((item) => (
              <p className="text-sm leading-[1.45] text-[#8d8a90]" key={item}>
                {item}
              </p>
            ))}
          </div>
        </div>
      ))}
    </footer>
  );
}
