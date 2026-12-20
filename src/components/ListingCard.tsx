import React, { useState } from 'react';
import { Layers, ShoppingBag } from 'lucide-react';
import { formatRupiah } from '../lib/format';
import type { Listing } from '../types/lapus';

interface ListingCardProps {
  listing: Listing;
  onSelect: (listing: Listing) => void;
}

export const ListingCard: React.FC<ListingCardProps> = ({ listing, onSelect }) => {
  const [imgError, setImgError] = useState(false);
  const cover = listing.photos[0] || '';
  const photoCount = listing.photos.length;

  return (
    <button
      type="button"
      onClick={() => onSelect(listing)}
      className="group text-left w-full flex flex-col bg-white border border-[#C6DCEF] rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0B5EA8]/50 hover:shadow-md hover:shadow-[#073B68]/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
    >
      <div className="relative aspect-[4/3] w-full bg-[#E4F0FA] overflow-hidden">
        {!imgError && cover ? (
          <img
            src={cover}
            alt={listing.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-[#E0F0FC] to-[#D5E6F5] text-[#375E7E]">
            <ShoppingBag className="w-8 h-8 mb-2 text-[#0B5EA8]/50" />
            <span className="text-xs font-medium text-center line-clamp-2">{listing.title}</span>
          </div>
        )}

        {listing.status === 'sold' && (
          <div className="absolute inset-0 bg-[#073B68]/65 flex items-center justify-center">
            <span className="px-3 py-1 rounded-lg bg-[#D4AF37] text-[#073B68] text-xs font-semibold">
              Terjual
            </span>
          </div>
        )}

        {photoCount > 1 && listing.status !== 'sold' && (
          <div className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#073B68]/80 border border-[#D4AF37]/35 text-[#F8FBFF] text-[11px] font-medium tabular-nums">
            <Layers className="w-3 h-3 text-[#D4AF37]" />
            {photoCount} foto
          </div>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center gap-1.5 text-xs text-[#446B8C] truncate">
          <span className="truncate">{listing.category}</span>
          <span aria-hidden="true">·</span>
          <span className="shrink-0">{listing.condition}</span>
        </div>

        <h3 className="mt-1.5 font-display text-[15px] font-semibold text-[#0B2942] leading-snug line-clamp-2 min-h-[2.6em]">
          {listing.title}
        </h3>

        <div className="mt-2 flex flex-wrap items-baseline justify-between gap-1">
          <p className="font-mono text-[15px] font-semibold text-[#8C6B14] tabular-nums">
            {(() => {
              const variants = listing.variants || [];
              if (variants.length > 0) {
                const prices = variants.map((v) => v.price);
                const minV = variants.reduce((m, v) => (v.price < m.price ? v : m), variants[0]);
                const hasSpread = Math.min(...prices) !== Math.max(...prices);
                return `${hasSpread ? 'Mulai ' : ''}${formatRupiah(minV.price)} / ${minV.unit}`;
              }
              return `${formatRupiah(listing.price)}${listing.unit ? ` / ${listing.unit}` : ''}`;
            })()}
          </p>
          {listing.variants && listing.variants.length > 0 && (
            <span className="text-[11px] font-medium text-[#0B5EA8]">
              {listing.variants.length} varian
            </span>
          )}
        </div>

        <div className="mt-auto pt-3 border-t border-[#D5E6F5] flex items-center justify-between gap-2 text-xs text-[#446B8C]">
          <span className="truncate">
            {listing.sellerName} · Thn. {listing.sellerAngkatan}
          </span>
          <span className="shrink-0 font-semibold text-[#0B5EA8]">
            {(() => {
              const methods =
                listing.shippingMethods && listing.shippingMethods.length > 0
                  ? listing.shippingMethods
                  : ['COD'];
              const first =
                methods[0] === 'Jasa Pengiriman' ? 'Jasa Kirim' : methods[0];
              return methods.length > 1 ? `${first} +${methods.length - 1}` : first;
            })()}
          </span>
        </div>
      </div>
    </button>
  );
};
