import type { EnjibimContent } from '../content/cms-runtime';

export type ReaderHotspot = EnjibimContent['READER_CONFIG']['hotspots'][number];

export interface TocHotspotsProps {
  hotspots: ReaderHotspot[];
  onSelectHotspot: (hotspot: ReaderHotspot) => void;
}

export function TocHotspots({ hotspots, onSelectHotspot }: TocHotspotsProps) {
  return (
    <div className="toc-hotspots">
      {hotspots.map((hs, i) => (
        <button
          key={hs.id}
          type="button"
          style={{
            left: `${(49 / 595) * 100}%`,
            width: `${(497 / 595) * 100}%`,
            top: `${((200 + i * 45) / 842) * 100}%`,
            height: `${(41 / 842) * 100}%`,
          }}
          aria-label={`${hs.title} — ${hs.page}`}
          title={hs.title}
          onClick={() => onSelectHotspot(hs)}
        />
      ))}
    </div>
  );
}
