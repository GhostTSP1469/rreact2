export function OfferSection() {
  return (
    <section className="mx-auto grid max-w-[1180px] grid-cols-[1fr_1.28fr] gap-6 pb-20 max-md:grid-cols-1 max-md:px-5" id="offers">
      <img alt="Coupon" className="h-full w-full rounded-[14px] object-cover" src="/assets/coupon-special.png" />
      <div className="grid gap-6">
        <img alt="Offer" className="h-full w-full rounded-[14px] object-cover" src="/assets/offer-banner.png" />
        <img
          alt="Indian Restaurant"
          className="h-full w-full rounded-[14px] object-cover"
          src="/assets/restaurant-banner.png"
        />
      </div>
    </section>
  );
}
