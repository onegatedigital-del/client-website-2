import { ArrowRight, Bell } from 'lucide-react';
import { ComingSoonAreaCard, Listing } from '../data/listings';
import { useRouter } from '../context/RouterContext';
import { SafeImage } from './SafeImage';

export function ListingCard({ listing }: { listing: Listing }) {
  const { navigate } = useRouter();
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(listing.price);

  return (
    <article className="card-lift bg-[#FFFFFF] border border-[#E2E5E3] rounded-lg overflow-hidden flex flex-col shadow-[0_12px_32px_rgba(17,19,21,0.06)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F6F7F6]">
        <SafeImage
          src={listing.images[0] || ''}
          alt={listing.imageAlts[0] || `${listing.address} in ${listing.city}`}
          roundedClassName="rounded-none"
          loading="lazy"
          className="w-full h-full object-cover"
          fallbackLabel={`${listing.address}, ${listing.city}`}
        />
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#111315] text-[#FFFFFF] text-xs font-semibold">
          {listing.status}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <p className="font-serif text-2xl font-bold text-[#111315] tabular-nums">
            {formattedPrice}
          </p>

          <div className="flex items-center gap-2 text-sm text-[#4F565E] tabular-nums">
            <span>{listing.beds} Beds</span>
            <span aria-hidden="true">·</span>
            <span>{listing.baths} Baths</span>
            <span aria-hidden="true">·</span>
            <span>{listing.sqft.toLocaleString()} Sq Ft</span>
          </div>

          <div className="text-[15px] text-[#111315]">
            <p className="font-medium">{listing.address}</p>
            <p className="text-sm text-[#4F565E]">
              {listing.city}, {listing.state} {listing.zip}
            </p>
          </div>
        </div>

        <div className="pt-3 border-t border-[#E2E5E3]">
          <a
            href="/properties"
            onClick={(e) => {
              e.preventDefault();
              navigate('/properties', {
                searchPrefill: { mode: 'buy', locations: [listing.city] },
              });
            }}
            className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-[#1B4D3E] hover:text-[#111315] transition-colors"
          >
            <span>View details</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function ComingSoonCard({
  card,
  onSelectArea,
}: {
  card: ComingSoonAreaCard;
  onSelectArea: (city: ComingSoonAreaCard['city']) => void;
}) {
  return (
    <article className="card-lift bg-[#FFFFFF] border border-[#E2E5E3] rounded-lg overflow-hidden flex flex-col shadow-[0_12px_32px_rgba(17,19,21,0.06)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F6F7F6]">
        <SafeImage
          src={card.imageUrl}
          alt={card.imageAlt}
          roundedClassName="rounded-none"
          loading="lazy"
          className="w-full h-full object-cover"
          fallbackLabel={card.city}
        />
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#111315] text-[#FFFFFF] text-xs font-semibold">
          Coming soon
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-1.5">
          <h3 className="font-serif text-2xl font-semibold text-[#111315]">{card.city}</h3>
          <p className="text-sm font-medium text-[#1B4D3E]">{card.neighborhoodLabel}</p>
          <p className="text-sm text-[#4F565E] leading-relaxed pt-1">{card.summary}</p>
        </div>

        <div className="pt-3 border-t border-[#E2E5E3]">
          <button
            type="button"
            onClick={() => onSelectArea(card.city)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-md border border-[#111315] text-[#111315] text-sm font-semibold hover:bg-[#111315] hover:text-[#FFFFFF] transition-colors cursor-pointer"
          >
            <Bell className="w-4 h-4" aria-hidden="true" />
            <span>Get alerts for this area</span>
          </button>
        </div>
      </div>
    </article>
  );
}
