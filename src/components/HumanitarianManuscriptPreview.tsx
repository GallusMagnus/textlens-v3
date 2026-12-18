import { useState } from 'react';
import { BarChart3, ShieldAlert } from 'lucide-react';

type Corpus = 'core' | 'other';

// Frozen candidate article-crisis pairs from the 12 October 2026 publication-grade
// PubMed register. These counts have not completed independent human screening.
const crisisCounts = [
  { name: 'Afghanistan', core: 0, other: 9 },
  { name: 'Burkina Faso', core: 0, other: 2 },
  { name: 'Democratic Republic of the Congo', core: 4, other: 28 },
  { name: 'Ethiopia', core: 0, other: 30 },
  { name: 'Haiti', core: 0, other: 5 },
  { name: 'Mali', core: 0, other: 4 },
  { name: 'Myanmar', core: 0, other: 17 },
  { name: 'Nigeria', core: 0, other: 27 },
  { name: 'Palestine / Gaza / Israel', core: 16, other: 32 },
  { name: 'Sudan', core: 7, other: 18 },
  { name: 'Somalia', core: 0, other: 11 },
  { name: 'South Sudan', core: 0, other: 9 },
  { name: 'Syria', core: 1, other: 29 },
  { name: 'Ukraine', core: 3, other: 18 },
  { name: 'Yemen', core: 1, other: 11 },
] as const;

const corpusLabels: Record<Corpus, string> = {
  core: 'Core 4',
  other: 'Other 30 journals',
};

function corpusSummary(corpus: Corpus) {
  const pairs = crisisCounts.reduce((sum, crisis) => sum + crisis[corpus], 0);
  const shares = crisisCounts.map(crisis => crisis[corpus] / pairs).filter(Boolean);
  return {
    pairs,
    articles: corpus === 'core' ? 32 : 209,
    zeroContexts: crisisCounts.length - shares.length,
    concentration: shares.reduce((sum, share) => sum + share * share, 0),
    entropy: -shares.reduce((sum, share) => sum + share * Math.log(share), 0) / Math.log(crisisCounts.length),
  };
}

const summaries = {
  core: corpusSummary('core'),
  other: corpusSummary('other'),
};

export default function HumanitarianManuscriptPreview() {
  const [selectedCorpus, setSelectedCorpus] = useState<Corpus>('core');
  const selected = summaries[selectedCorpus];
  const sortedCrises = [...crisisCounts].sort((a, b) => b[selectedCorpus] - a[selectedCorpus] || a.name.localeCompare(b.name));
  const largestCount = sortedCrises[0][selectedCorpus];

  return (
    <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-2xs">
      <div className="border-b border-slate-200 bg-slate-50/70 px-5 py-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-slate-900">
            <BarChart3 className="h-4 w-4 text-indigo-655" />
            Manuscript preview
          </h3>
          <span className="rounded border border-amber-200 bg-amber-50 px-2.5 py-1 font-mono text-[10px] font-bold text-amber-800">
            Preliminary · human review pending
          </span>
        </div>
        <p className="mt-2 max-w-4xl text-xs leading-relaxed text-slate-600">
          Candidate coverage across 15 INFORM-eligible contexts in the 7 October 2023–7 October 2026 study window.
          This is the frozen publication-grade search behind the 4 December manuscript draft.
        </p>
      </div>

      <div className="space-y-5 p-5">
        <div className="flex items-start gap-2 rounded-md border border-amber-200 bg-amber-50/70 p-3 text-xs leading-relaxed text-amber-950">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            These are automated title and abstract matches, not confirmed coverage. All 282 article–crisis pairs
            await formal human screening. Counts and rankings may change; the literature monitor below does not refresh this frozen preview.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {(['core', 'other'] as const).map(corpus => {
            const summary = summaries[corpus];
            return (
              <div key={corpus} className="rounded-md border border-slate-200 bg-slate-50/55 p-4">
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-500">{corpusLabels[corpus]}</p>
                <p className="mt-1 text-xl font-bold text-slate-950">{summary.pairs} <span className="text-xs font-medium text-slate-500">candidate pairs</span></p>
                <p className="mt-1 text-[11px] text-slate-600">{summary.articles} unique articles · {summary.zeroContexts} of 15 contexts with no candidate pair</p>
                <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-200 pt-3 text-[11px]">
                  <div><span className="block text-slate-500">Concentration (HHI)</span><strong className="text-slate-900">{summary.concentration.toFixed(3)}</strong></div>
                  <div><span className="block text-slate-500">Normalized entropy</span><strong className="text-slate-900">{summary.entropy.toFixed(3)}</strong></div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="rounded-md border border-slate-200">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/45 px-4 py-3">
            <div>
              <h4 className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-900">Candidate pairs by context</h4>
              <p className="mt-1 text-[11px] text-slate-500">Count and share of {selected.pairs} pairs. Bar length is relative to the largest context in this group.</p>
            </div>
            <div role="group" aria-label="Journal group" className="flex rounded-md border border-slate-200 bg-white p-0.5">
              {(['core', 'other'] as const).map(corpus => (
                <button
                  key={corpus}
                  type="button"
                  aria-pressed={selectedCorpus === corpus}
                  onClick={() => setSelectedCorpus(corpus)}
                  className={`rounded px-2.5 py-1.5 font-mono text-[10px] font-bold transition-colors ${selectedCorpus === corpus ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
                >
                  {corpusLabels[corpus]}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-2 p-4">
            {sortedCrises.map(crisis => {
              const count = crisis[selectedCorpus];
              const share = count / selected.pairs;
              return (
                <div key={crisis.name} className="grid grid-cols-[minmax(0,180px)_minmax(0,1fr)_70px] items-center gap-2 text-[11px] sm:grid-cols-[minmax(0,230px)_minmax(0,1fr)_80px]">
                  <span className="truncate text-slate-700" title={crisis.name}>{crisis.name}</span>
                  <div className="h-2.5 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
                    <div className="h-full rounded-full bg-indigo-500" style={{ width: `${(count / largestCount) * 100}%` }} />
                  </div>
                  <span className="text-right font-mono tabular-nums text-slate-650">{count} · {(share * 100).toFixed(1)}%</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-md border border-slate-200 bg-slate-50/55 p-4 text-xs leading-relaxed text-slate-600">
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-800">How to read this preview</p>
          <p className="mt-2">Observed coverage and concentration are the manuscript’s primary comparisons. Need-based ratios are secondary and use three separate monthly models; no single ratio is a definitive measure of editorial attention or intent.</p>
          <p className="mt-2">Next gate: independent screening of all 282 pairs, plus the planned audit of records with humanitarian terms but no geography match. The candidate register was generated 12 October 2026.</p>
        </div>
      </div>
    </section>
  );
}
