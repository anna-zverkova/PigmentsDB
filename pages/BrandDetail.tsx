import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BRAND_BY_ID, PAINTS_BY_BRAND_ID } from '../constants';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { SwatchPreview } from '../components/SwatchPreview';
import { useComparison } from '../App';
import { Paint } from '../types';

export const BrandDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const brand = useMemo(() => (id ? BRAND_BY_ID.get(id) : undefined), [id]);
  const paints = useMemo(() => (brand ? PAINTS_BY_BRAND_ID.get(brand.id) ?? [] : []), [brand]);
  const singlePigmentCount = useMemo(
    () => paints.filter(p => p.pigmentCodes.length === 1 && p.pigmentCodes[0] !== '—').length,
    [paints]
  );

  if (!brand) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Brand not found</h1>
        <Link to="/brands"><Button>Back to Brands</Button></Link>
      </div>
    );
  }
  const country = brand.country || 'Unknown';
  const binder = brand.binder || 'Unknown';
  const description = brand.description?.trim() || `${brand.name} is a watercolor paint brand based in ${country}.`;
  const comment = brand.comment?.trim();
  const colourChartHref = brand.id === 'kusakabe'
    ? '/pdfs/kusakabe-colour-chart.pdf'
    : brand.id === 'art-spectrum'
      ? '/pdfs/art-spectrum-colour-chart.pdf'
    : brand.id === 'blockx'
      ? '/pdfs/blockx-colour-chart.pdf'
    : brand.id === 'schmincke'
      ? '/pdfs/schmincke-colour-chart.pdf'
    : brand.id === 'lukas'
      ? '/pdfs/lukas-aquarell-colour-chart.pdf'
    : brand.id === 'maimeriblu'
      ? '/pdfs/maimeriblu-colour-chart.pdf'
    : brand.id === 'mijello'
      ? '/pdfs/mijello-mission-gold-colour-chart.pdf'
    : brand.id === 'rembrandt'
      ? '/pdfs/Rembrandt-Colour-Chart.pdf'
    : brand.id === 'sennelier'
      ? '/pdfs/sennelier-colour-chart.pdf'
    : brand.id === 'turner'
      ? '/pdfs/turner-colour-chart.pdf'
    : brand.id === 'wn'
      ? '/pdfs/Winsor-and-Newton-Professional-color-chart.pdf'
    : brand.id === 'wn-cotman'
      ? '/pdfs/Winsor-and-Newton-Cotman-color-chart.pdf'
    : brand.id === 'finetec'
      ? '/pdfs/finetec-colour-chart.pdf'
    : brand.id === 'holbein'
      ? '/pdfs/holbein-colour-chart.pdf'
    : brand.id === 'old-holland'
      ? '/pdfs/old-holland-colour-chart.pdf'
    : brand.id === 'michael-harding'
      ? '/pdfs/michael-harding-colour-chart.pdf'
    : brand.id === 'm-graham'
      ? '/pdfs/M.-Graham-colour-chart.pdf'
    : brand.id === 'da-vinci'
      ? '/pdfs/da-vinci-colour-chart.pdf'
    : brand.id === 'daler-rowney-prof'
      ? '/pdfs/daler-rowney-prof-colour-chart.pdf'
      : brand.id === 'white-nights'
        ? '/pdfs/white-nights-colour-chart.pdf'
      : brand.id === 'ds'
        ? '/pdfs/daniel-smith-colour-chart.pdf'
      : brand.id === 'a-gallo'
        ? '/pdfs/A_Gallo_color_chart.pdf'
      : brand.id === 'grumbacher-finest'
        ? '/pdfs/grumbacher-finest-colour-chart.pdf'
      : brand.id === 'blick'
        ? '/pdfs/blick-artists-watercolor.pdf'
      : brand.id === 'roman-szmal'
        ? '/pdfs/roman-szmal-colour-chart.pdf'
      : undefined;
  const colourChartLabel = brand.id === 'daler-rowney-prof'
    ? 'View Daler Rowney Professional colour chart (PDF)'
    : brand.id === 'art-spectrum'
      ? 'View Art Spectrum colour chart (PDF)'
    : brand.id === 'blockx'
      ? 'View Blockx colour chart (PDF)'
    : brand.id === 'schmincke'
      ? 'View Schmincke colour chart (PDF)'
    : brand.id === 'lukas'
      ? 'View Lukas Aquarell colour chart (PDF)'
    : brand.id === 'maimeriblu'
      ? 'View MaimeriBlu colour chart (PDF)'
    : brand.id === 'mijello'
      ? 'View Mijello Mission Gold colour chart (PDF)'
    : brand.id === 'rembrandt'
      ? 'View Rembrandt colour chart (PDF)'
    : brand.id === 'sennelier'
      ? 'View Sennelier colour chart (PDF)'
    : brand.id === 'turner'
      ? 'View Turner colour chart (PDF)'
    : brand.id === 'wn'
      ? 'View Winsor & Newton Professional colour chart (PDF)'
    : brand.id === 'wn-cotman'
      ? 'View Winsor & Newton Cotman colour chart (PDF)'
    : brand.id === 'finetec'
      ? 'View Finetec colour chart (PDF)'
    : brand.id === 'holbein'
      ? 'View Holbein colour chart (PDF)'
    : brand.id === 'old-holland'
      ? 'View Old Holland colour chart (PDF)'
    : brand.id === 'michael-harding'
      ? 'View Michael Harding colour chart (PDF)'
    : brand.id === 'm-graham'
      ? 'View M. Graham colour chart (PDF)'
    : brand.id === 'da-vinci'
      ? 'View Da Vinci Paints colour chart (PDF)'
    : brand.id === 'white-nights'
      ? 'View White Nights colour chart (PDF)'
      : brand.id === 'ds'
        ? 'View Daniel Smith colour chart (PDF)'
      : brand.id === 'a-gallo'
        ? 'View A Gallo colour chart (PDF)'
      : brand.id === 'grumbacher-finest'
        ? 'View Grumbacher Finest colour chart (PDF)'
      : brand.id === 'blick'
        ? 'View Blick Artists Watercolor colour chart (PDF)'
      : brand.id === 'roman-szmal'
        ? 'View Roman Szmal colour chart (PDF)'
      : 'View Kusakabe colour chart (PDF)';

  return (
    <div className="min-h-screen bg-neutral-50 pb-20">
      <div className="bg-white border-b border-neutral-200 py-10">
        <div className="container mx-auto px-4 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center text-lg font-bold text-neutral-500">
              {brand.logo}
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-neutral-900">{brand.name}</h1>
          </div>
          <div className="flex flex-wrap gap-6 text-sm text-neutral-600">
            <div><span className="font-medium text-neutral-800">Country:</span> {country}</div>
            <div><span className="font-medium text-neutral-800">Binder:</span> {binder}</div>
            <div><span className="font-medium text-neutral-800">Watercolors:</span> {paints.length}</div>
            <div><span className="font-medium text-neutral-800">Single Pigment Colors:</span> {singlePigmentCount}</div>
          </div>
          <div className="max-w-3xl space-y-3 text-neutral-600 leading-relaxed">
            <p>{description}</p>
            {comment && (
              <p>
                <span className="font-medium text-neutral-800">Comment:</span> {comment}
              </p>
            )}
            {colourChartHref && (
              <a
                href={colourChartHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-md border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-800 shadow-sm transition-colors hover:border-neutral-500 hover:bg-neutral-50"
              >
                {colourChartLabel}
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Card className="bg-white border-neutral-200 shadow-sm overflow-hidden">
          <PaintTable paints={paints} />
        </Card>
      </div>
    </div>
  );
};

const PaintTable: React.FC<{ paints: Paint[] }> = ({ paints }) => {
  const { selectedPaintIds, togglePaint } = useComparison();

  if (paints.length === 0) {
    return <div className="p-8 text-center text-neutral-500">No paints found for this brand.</div>;
  }

  const headers = [
    'Paint Name',
    'Pigment(s)',
    'Swatch',
    'Color No.',
    'Year First Released',
    'Hue',
    'Color Warmth',
    'Series',
    'Colour',
    'Hex Code',
    'Light',
    'Staining',
    'Staining vs Lifting',
    'Flow/Spread',
    'Granulation',
    'Transparency/Opacity',
    'Tinting Strength',
    'Performance',
    'Toxicity',
    'Vegan',
    'Collection',
    'Action'
  ];

  return (
    <div className="overflow-x-auto pb-4">
      <table className="w-full text-left text-sm">
        <thead className="bg-neutral-50 border-b border-neutral-200">
          <tr>
            {headers.map((h, i) => (
              <th key={h} className={`px-4 py-3 font-medium text-neutral-500 whitespace-nowrap ${i === headers.length - 1 ? 'sticky right-0 bg-neutral-50 shadow-[inset_1px_0_0_rgba(0,0,0,0.05)]' : ''}`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-100">
          {paints.map(paint => {
            const isSelected = selectedPaintIds.includes(paint.id);
            return (
              <tr key={paint.id} className="group hover:bg-neutral-50/50 transition-colors">
                <td className="px-4 py-3 text-neutral-900 font-medium min-w-[150px]">
                  <Link to={`/paints/${paint.id}`} className="hover:underline hover:text-blue-600">
                    {paint.name}
                  </Link>
                </td>
                <td className="px-4 py-3 text-neutral-600 whitespace-nowrap">{paint.pigmentCodes.join(', ')}</td>
                <td className="px-4 py-3">
                  <SwatchPreview
                    src={paint.swatchImage}
                    alt={`${paint.name} swatch`}
                    variant="badge"
                    className="h-10 w-16"
                    labelClassName="block text-[9px] leading-none"
                  />
                </td>
                <td className="px-4 py-3 text-neutral-600 font-mono text-xs whitespace-nowrap">{paint.paintNumber || '—'}</td>
                <td className="px-4 py-3 text-neutral-600 whitespace-nowrap">{paint.yearFirstReleased || '—'}</td>
                <td className="px-4 py-3 text-neutral-600 whitespace-nowrap">{paint.hue || '—'}</td>
                <td className="px-4 py-3 text-neutral-600 whitespace-nowrap">{paint.colorWarmth || '—'}</td>
                <td className="px-4 py-3 text-neutral-600 text-center whitespace-nowrap">{paint.series || '—'}</td>
                <td className="px-4 py-3 text-center">
                  <div
                    className="w-6 h-6 rounded-full border border-neutral-200 shadow-sm mx-auto"
                    style={{ backgroundColor: paint.hex || '#E6D9C6' }}
                    title={paint.name}
                  />
                </td>
                <td className="px-4 py-3 text-neutral-600 font-mono text-xs whitespace-nowrap">
                  {paint.hex || '—'}
                </td>
                <td className="px-4 py-3 text-neutral-600 text-center whitespace-nowrap">{paint.lightfastness}</td>
                <td className="px-4 py-3 text-neutral-600 text-center whitespace-nowrap">{paint.staining}</td>
                <td className="px-4 py-3 text-neutral-600 text-center min-w-[120px]">{paint.stainingVsLifting || '—'}</td>
                <td className="px-4 py-3 text-neutral-600 text-center whitespace-nowrap">{paint.flow || '—'}</td>
                <td className="px-4 py-3 text-neutral-600 text-center whitespace-nowrap">{paint.granulation}</td>
                <td className="px-4 py-3 text-neutral-600 text-center whitespace-nowrap">{paint.transparency}</td>
                <td className="px-4 py-3 text-neutral-600 text-center whitespace-nowrap">{paint.tintingStrength || '—'}</td>
                <td className="px-4 py-3 text-neutral-600 text-center whitespace-nowrap">{paint.performance || '—'}</td>
                <td className="px-4 py-3 text-neutral-600 text-center whitespace-nowrap">{paint.toxicity || '—'}</td>
                <td className="px-4 py-3 text-neutral-600 text-center whitespace-nowrap">{paint.isVegan ? 'Yes' : 'No'}</td>
                <td className="px-4 py-3 text-neutral-600 min-w-[120px]">{paint.collection || '—'}</td>
                <td className="px-4 py-3 text-right sticky right-0 bg-white group-hover:bg-neutral-50 shadow-[inset_1px_0_0_rgba(0,0,0,0.05)] whitespace-nowrap">
                  <Button
                    size="sm"
                    variant={isSelected ? 'secondary' : 'outline'}
                    onClick={() => togglePaint(paint.id)}
                    className={isSelected ? 'bg-blue-50 text-blue-700 border-blue-200' : ''}
                  >
                    {isSelected ? 'Added' : 'Compare'}
                  </Button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
