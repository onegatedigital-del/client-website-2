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
    <article className="card-lift bg-[#FFFFFF] border border-[#E4DED3] rounded-lg overflow-hidden flex flex-col shadow-[0_10px_30px_rgba(27,42,58,0.08)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F1ECE4]">
        <SafeImage
          src={listing.images[0] || ''}
          alt={listing.imageAlts[0] || `${listing.address} in ${listing.city}`}
          roundedClassName="rounded-none"
          loading="lazy"
          className="w-full h-full object-cover"
          fallbackLabel={`${listing.address}, ${listing.city}`}
        />
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#B08D57] text-[#1B2A3A] text-xs font-semibold">
          {listing.status}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <p className="font-serif text-2xl font-bold text-[#1B2A3A] tabular-nums">
            {formattedPrice}
          </p>

          <div className="flex items-center gap-2 text-sm text-[#5B6573] tabular-nums">
            <span>{listing.beds} Beds</span>
            <span aria-hidden="true">·</span>
            <span>{listing.baths} Baths</span>
            <span aria-hidden="true">·</span>
            <span>{listing.sqft.toLocaleString()} Sq Ft</span>
          </div>

          <div className="text-[15px] text-[#1F2A36]">
            <p className="font-medium">{listing.address}</p>
            <p className="text-sm text-[#5B6573]">
              {listing.city}, {listing.state} {listing.zip}
            </p>
          </div>
        </div>

        <div className="pt-3 border-t border-[#E4DED3]">
          <a
            href="/properties"
            onClick={(e) => {
              e.preventDefault();
              navigate('/properties', {
                searchPrefill: { mode: 'buy', locations: [listing.city] },
              });
            }}
            className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-[#1B2A3A] hover:text-[#8F6F40] transition-colors"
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
    <article className="card-lift bg-[#FFFFFF] border border-[#E4DED3] rounded-lg overflow-hidden flex flex-col shadow-[0_10px_30px_rgba(27,42,58,0.08)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F1ECE4]">
        <SafeImage
          src={card.imageUrl}
          alt={card.imageAlt}
          roundedClassName="rounded-none"
          loading="lazy"
          className="w-full h-full object-cover"
          fallbackLabel={card.city}
        />
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#B08D57] text-[#1B2A3A] text-xs font-semibold">
          Coming soon
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-1.5">
          <h3 className="font-serif text-[22px] font-semibold text-[#1B2A3A]">{card.city}</h3>
          <p className="text-sm font-medium text-[#5B6573]">{card.neighborhoodLabel}</p>
          <p className="text-sm text-[#1F2A36] leading-relaxed pt-1">{card.summary}</p>
        </div>

        <div className="pt-3 border-t border-[#E4DED3]">
          <button
            type="button"
            onClick={() => onSelectArea(card.city)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-md border border-[#1B2A3A] text-[#1B2A3A] text-sm font-semibold hover:bg-[#1B2A3A] hover:text-[#FAF8F5] transition-colors cursor-pointer"
          >
            <Bell className="w-4 h-4" aria-hidden="true" />
            <span>Get alerts for this area</span>
          </button>
        </div>
      </div>
    </article>
  );
}
