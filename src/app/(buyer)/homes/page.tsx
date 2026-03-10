"use client";
import { useState } from "react";
import { Link2, Camera, Heart, Search, Share2, Bed, Bath, Maximize2 } from "lucide-react";
import { config } from "@/lib/config";

const P = config.primaryColor;
const PL = config.primaryLight;

interface Property {
  id: number;
  name: string;
  address: string;
  neighborhood: string;
  img: string;
  liked: boolean;
  price: string;
  pricePerSqft: string;
  beds: number;
  baths: number;
  sqft: string;
  daysOnMarket: number;
  pros: string[];
  cons: string[];
  agentComment: string;
}

const PROPERTIES: Property[] = [
  {
    id: 1,
    name: "Willow Creek Estates",
    address: "124 Oakwood Dr, Frisco, TX",
    neighborhood: "Frisco",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=700&h=420&fit=crop",
    liked: true,
    price: "$549,000",
    pricePerSqft: "$178/sqft",
    beds: 4,
    baths: 3,
    sqft: "3,085",
    daysOnMarket: 6,
    pros: ["Modern Kitchen", "Natural Lights"],
    cons: ["Small Yard", "Old Roof"],
    agentComment: "Great investment potential. The neighborhood is appreciating fast. Kitchen remodel was done in 2022.",
  },
  {
    id: 2,
    name: "The Azure Villa",
    address: "842 Skyline Ave, Prosper, TX",
    neighborhood: "Prosper",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=700&h=420&fit=crop",
    liked: false,
    price: "$624,900",
    pricePerSqft: "$195/sqft",
    beds: 5,
    baths: 4,
    sqft: "3,205",
    daysOnMarket: 14,
    pros: ["Open Layout", "Modern Design"],
    cons: ["Steep Driveway"],
    agentComment: "The view is unbeatable. I'd suggest checking the foundation due to the hillside location.",
  },
];

type Tab = "url" | "photo";

export default function HomesPage() {
  const [tab, setTab] = useState<Tab>("url");
  const [url, setUrl] = useState("");
  const [liked, setLiked] = useState<Set<number>>(new Set(PROPERTIES.filter(p => p.liked).map(p => p.id)));

  return (
    <div className="min-h-full bg-white">

      {/* Header */}
      <div className="px-5 pt-12 pb-4">
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-2xl font-extrabold text-[#1a1a2e]">Import Listing</h1>
          <button className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "#f5f5f7" }}>
            <Search size={17} color="#1a1a2e" strokeWidth={2} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-4">
          {([["url", "URL Link", Link2], ["photo", "Upload Photo", Camera]] as [Tab, string, React.ElementType][]).map(([key, label, Icon]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all"
              style={
                tab === key
                  ? { background: P, color: "#fff" }
                  : { background: "#f5f5f7", color: "#8e8e9a" }
              }
            >
              <Icon size={14} />
              {label}
            </button>
          ))}
        </div>

        {/* URL input */}
        {tab === "url" && (
          <div className="flex gap-2">
            <input
              type="url"
              value={url}
              onChange={e => setUrl(e.target.value)}
              placeholder="Paste listing URL..."
              className="flex-1 px-4 py-3 rounded-xl text-sm font-medium text-[#1a1a2e] outline-none"
              style={{ background: "#f5f5f7" }}
            />
            <button
              className="px-5 py-3 rounded-xl text-sm font-bold text-white active:scale-95 transition-transform"
              style={{ background: P }}
            >
              Import
            </button>
          </div>
        )}
        {tab === "photo" && (
          <label
            className="flex items-center justify-center gap-2 w-full py-10 rounded-xl border-2 border-dashed text-sm font-semibold cursor-pointer"
            style={{ borderColor: P, color: P, background: PL }}
          >
            <Camera size={18} />
            Tap to upload a photo
            <input type="file" accept="image/*" className="hidden" />
          </label>
        )}
      </div>

      {/* Properties */}
      <div className="px-5 pb-6">
        <h2 className="text-lg font-extrabold text-[#1a1a2e] mb-4">Imported Properties</h2>
        <div className="flex flex-col gap-5">
          {PROPERTIES.map(p => (
            <div key={p.id} className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(0,0,0,0.07)" }}>
              {/* Photo */}
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.img} alt={p.name} className="w-full h-44 object-cover" />
                <span
                  className="absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full"
                  style={{ background: p.daysOnMarket <= 7 ? "#f0fdf4" : "#fef9ec", color: p.daysOnMarket <= 7 ? "#16a34a" : "#b45309" }}
                >
                  {p.daysOnMarket <= 7 ? `New · ${p.daysOnMarket}d ago` : `${p.daysOnMarket} days ago`}
                </span>
                <button
                  onClick={() => setLiked(prev => {
                    const n = new Set(prev);
                    n.has(p.id) ? n.delete(p.id) : n.add(p.id);
                    return n;
                  })}
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-sm active:scale-90 transition-transform"
                >
                  <Heart
                    size={17}
                    strokeWidth={2}
                    color={liked.has(p.id) ? P : "#8e8e9a"}
                    fill={liked.has(p.id) ? P : "none"}
                  />
                </button>
              </div>

              {/* Body */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-1">
                  <p className="text-base font-extrabold text-[#1a1a2e]">{p.name}</p>
                  <span
                    className="text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ml-2"
                    style={{ background: PL, color: P }}
                  >
                    {p.neighborhood}
                  </span>
                </div>
                <p className="text-xs text-[#8e8e9a] mb-3">{p.address}</p>

                {/* Price row */}
                <div className="flex items-center justify-between mb-3">
                  <p className="text-lg font-extrabold" style={{ color: P }}>{p.price}</p>
                  <p className="text-xs text-[#8e8e9a] font-semibold">{p.pricePerSqft}</p>
                </div>

                {/* Beds / Baths / SqFt strip */}
                <div className="flex gap-4 mb-4 pb-4" style={{ borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
                  {[
                    { Icon: Bed,       value: `${p.beds} bd` },
                    { Icon: Bath,      value: `${p.baths} ba` },
                    { Icon: Maximize2, value: `${p.sqft} sqft` },
                  ].map(({ Icon, value }) => (
                    <div key={value} className="flex items-center gap-1.5">
                      <Icon size={13} color="#8e8e9a" />
                      <span className="text-xs font-semibold text-[#1a1a2e]">{value}</span>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-3 mb-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-green-600 mb-1.5">What I Like</p>
                    <div className="flex flex-wrap gap-1.5">
                      {p.pros.map(tag => (
                        <span key={tag} className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: "#f0fdf4", color: "#16a34a" }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  {p.cons.length > 0 && (
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-red-500 mb-1.5">Needs Work</p>
                      <div className="flex flex-wrap gap-1.5">
                        {p.cons.map(tag => (
                          <span key={tag} className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: "#fef2f2", color: "#dc2626" }}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Agent comment */}
                <div className="rounded-xl p-3 mb-3" style={{ background: "#f5f5f7" }}>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#8e8e9a] mb-1">
                    {config.agentFirstName}&apos;s Comment
                  </p>
                  <p className="text-xs text-[#48484a] leading-relaxed italic">&ldquo;{p.agentComment}&rdquo;</p>
                </div>

                {/* Share with agent */}
                <a
                  href={`mailto:${config.agentEmail}?subject=Check out this listing&body=I found a listing I want to discuss: ${p.name} - ${p.address} (${p.price})`}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold"
                  style={{ background: PL, color: P }}
                >
                  <Share2 size={14} /> Share with {config.agentFirstName}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
