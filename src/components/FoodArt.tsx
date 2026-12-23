import type { FoodArt as Kind } from '../trips/types';

const ink = '#0d2236';
const crust = '#e0a04e', crustD = '#c27f33', cream = '#fff3dc', leaf = '#6fa85a', red = '#d9553f', plate = '#ffffff', plateD = '#dfe8ee';

const Plate = () => (
  <>
    <ellipse cx="60" cy="74" rx="44" ry="7" fill={ink} opacity="0.14" />
    <ellipse cx="60" cy="66" rx="46" ry="13" fill={plateD} />
    <ellipse cx="60" cy="64" rx="46" ry="12.500" fill={plate} />
    <ellipse cx="60" cy="63.500" rx="33" ry="7.500" fill={plateD} opacity="0.7" />
  </>
);
const Steam = () => <path d="M50 24q-5-5 0-10t0-9M62 22q-5-5 0-10t0-9M74 24q-5-5 0-10t0-9" stroke="#fff" stroke-width="2.600" stroke-linecap="round" fill="none" opacity="0.75" />;

const ART: Record<Kind, { bg: string; draw: () => preact.JSX.Element }> = {
  burger: { bg: '#f7c873', draw: () => (
    <><Plate /><path d="M31 58h58q0 10-10 10H41q-10 0-10-10Z" fill={crustD} /><rect x="29" y="50" width="62" height="9" rx="4.500" fill="#7a4327" /><path d="M29 49h62l-9 8-8-6-9 6-10-6-9 6Z" fill="#ffc23c" /><path d="M27 46q5-5 9 0t9 0 9 0 9 0 9 0 9 0 9 0q3 5-3 5H30q-6 0-3-5Z" fill={leaf} /><path d="M30 44q0-24 30-24t30 24Z" fill={crust} /><path d="M37 36q4-10 16-12" stroke="#f3c483" stroke-width="4" stroke-linecap="round" fill="none" /><g fill={cream}><ellipse cx="58" cy="28" rx="2.400" ry="1.400" /><ellipse cx="70" cy="30" rx="2.400" ry="1.400" /><ellipse cx="64" cy="36" rx="2.400" ry="1.400" /><ellipse cx="78" cy="38" rx="2.400" ry="1.400" /></g></>
  ) },
  pie: { bg: '#f2b98a', draw: () => (
    <><Steam /><Plate /><path d="M28 44h64l-7 20q-1 4-6 4H41q-5 0-6-4Z" fill={crustD} /><path d="M38 46l4 20M50 46l2 21M62 46v21M74 46l-3 21M84 46l-5 19" stroke="#a5672a" stroke-width="2" opacity="0.6" /><path d="M25 44q0-16 35-16t35 16q0 5-5 5H30q-5 0-5-5Z" fill={crust} /><path d="M48 36l5 5M60 34v7M72 36l-5 5" stroke="#8d5423" stroke-width="3" stroke-linecap="round" /><path d="M31 42q3-7 14-9" stroke="#f3c483" stroke-width="3.500" stroke-linecap="round" fill="none" /></>
  ) },
  pizza: { bg: '#f3a58d', draw: () => (
    <><ellipse cx="60" cy="72" rx="42" ry="8" fill={ink} opacity="0.14" /><circle cx="60" cy="44" r="33" fill={crust} /><circle cx="60" cy="44" r="27" fill="#ffd37a" /><path d="M60 44 33 40M60 44 80 26M60 44 74 67" stroke={crustD} stroke-width="1.800" opacity="0.7" /><g fill={red}><circle cx="49" cy="29" r="5.500" /><circle cx="72" cy="40" r="5.500" /><circle cx="50" cy="55" r="5.500" /><circle cx="68" cy="58" r="4" /></g><g fill={leaf}><path d="M60 32q7-3 8 3-6 3-8-3ZM39 47q7-3 8 3-6 3-8-3ZM60 50q7-3 8 3-6 3-8-3Z" /></g></>
  ) },
  sandwich: { bg: '#bcd6a4', draw: () => (
    <><Plate /><path d="M24 62 60 22l36 40Z" fill={crust} stroke={crust} stroke-width="5" stroke-linejoin="round" /><path d="M31 58 60 26l29 32Z" fill={cream} /><rect x="22" y="56" width="76" height="5" rx="2.500" fill={leaf} /><rect x="24" y="60" width="72" height="4" rx="2" fill={red} /><rect x="24" y="63" width="72" height="5" rx="2.500" fill={crust} /></>
  ) },
  cafe: { bg: '#a9c9d8', draw: () => (
    <><Steam /><Plate /><path d="M36 34h46v14q0 18-18 18H54q-18 0-18-18Z" fill="#ff8a00" /><path d="M82 39h4q9 0 9 8t-9 8h-6" stroke="#ff8a00" stroke-width="5" fill="none" /><ellipse cx="59" cy="34" rx="23" ry="6" fill="#ffb35c" /><ellipse cx="59" cy="34.500" rx="19" ry="4.500" fill="#8a5a3b" /><path d="M59 38q-8-3-6-5t6 1q4-3 6-1t-6 5Z" fill={cream} /></>
  ) },
  brunch: { bg: '#f8d98c', draw: () => (
    <><Plate /><path d="M30 58q-3-22 16-24t20 4q10-2 14 8t-6 14-24 4-20-6Z" fill="#fff" /><path d="M30 58q-3-22 16-24t20 4q10-2 14 8t-6 14-24 4-20-6Z" fill="none" stroke="#e9eef2" stroke-width="2" /><circle cx="52" cy="48" r="9" fill="#ffb21c" /><path d="M47 45q2-4 6-4" stroke="#ffd97a" stroke-width="2.500" stroke-linecap="round" fill="none" /><path d="M74 62q4-8 12-8t10 4-5 8-17-4Z" fill={red} opacity="0.85" /><path d="M72 40q10-9 18-3-7 9-18 3Z" fill={leaf} /></>
  ) },
  bakery: { bg: '#efc9a0', draw: () => (
    <><Plate /><path d="M22 56q2-28 38-30 36 2 38 30 0 8-9 6-4-14-29-15-25 1-29 15-9 2-9-6Z" fill={crust} /><path d="M40 31q-4 8-3 17M52 27q-3 9-2 20M68 27q3 9 2 20M80 31q4 8 3 17" stroke="#a5672a" stroke-width="2.800" stroke-linecap="round" fill="none" opacity="0.75" /><path d="M29 44q5-9 11-11" stroke="#f6d09a" stroke-width="3.500" stroke-linecap="round" fill="none" /></>
  ) },
  icecream: { bg: '#f4bfc4', draw: () => (
    <><ellipse cx="60" cy="82" rx="16" ry="3" fill={ink} opacity="0.12" /><path d="M42 46h36L60 82Z" fill={crust} /><path d="M46 54 66 70M52 48 70 63M74 54 54 70M68 48 50 63" stroke={crustD} stroke-width="1.800" /><circle cx="47" cy="38" r="14" fill="#8a5a3b" /><circle cx="73" cy="38" r="14" fill={cream} /><circle cx="60" cy="24" r="14" fill="#c9446a" /><path d="M34 42q4 9 10 5 5 6 11 1 5 6 10 0 6 5 11-1 7 4 10-5Z" fill="#fff3dc" /><path d="M52 20q2-5 7-6" stroke="#fff" stroke-width="2.800" stroke-linecap="round" fill="none" opacity="0.7" /></>
  ) },
  fish: { bg: '#8fc3cf', draw: () => (
    <><Plate /><path d="M24 48q18-20 44-12 8 3 14 10l14-11q-4 13 0 26l-14-10q-8 9-18 11-24 3-40-14Z" fill="#f2886e" /><path d="M28 50q18 12 38 8" stroke="#ffd0bd" stroke-width="4" stroke-linecap="round" fill="none" /><circle cx="37" cy="45" r="2.600" fill={ink} /><path d="M50 40q6 8 0 17M60 40q5 8 0 15" stroke="#cf6349" stroke-width="2.400" stroke-linecap="round" fill="none" /><path d="M84 62a9 9 0 1 1 14 7Z" fill="#ffd94a" stroke="#f4b91c" stroke-width="1.600" /></>
  ) },
  meat: { bg: '#e3a48a', draw: () => (
    <><Steam /><Plate /><path d="M26 54q2-22 28-22 24 0 26 18t-22 16q-32 0-32-12Z" fill="#a85632" /><path d="M35 46q6-8 18-8" stroke="#d58a5f" stroke-width="4" stroke-linecap="round" fill="none" /><path d="M78 46 95 33" stroke={cream} stroke-width="7" stroke-linecap="round" /><circle cx="95" cy="29" r="5" fill={cream} /><circle cx="99" cy="35" r="5" fill={cream} /><path d="M44 62q4-9 9-1M57 63q5-8 9 0" stroke={leaf} stroke-width="3.200" stroke-linecap="round" fill="none" /></>
  ) },
  steak: { bg: '#d8a27c', draw: () => (
    <><Plate /><path d="M27 52q-2-20 21-20 9 0 16 5t18 3q12 2 9 14t-20 11q-10-2-20 0-23 2-24-13Z" fill="#8f3f2a" /><path d="M31 51q0-15 17-15 9 0 15 5t18 4q8 2 6 9" stroke="#f2c6a6" stroke-width="3.500" fill="none" stroke-linecap="round" /><path d="M42 44l10 14M54 43l10 14M67 46l7 11" stroke="#4e2015" stroke-width="3" stroke-linecap="round" /><path d="M86 38q-2-12 8-15-1 11-8 15Z" fill={leaf} /></>
  ) },
  bowl: { bg: '#b9d3bf', draw: () => (
    <><Steam /><ellipse cx="60" cy="77" rx="30" ry="5" fill={ink} opacity="0.14" /><ellipse cx="60" cy="44" rx="37" ry="13" fill={cream} /><path d="M33 40q8-12 18-6l-7 11ZM48 36q9-10 18-3l-8 11Z" fill="#f2886e" /><path d="M36 39l8 4M52 35l7 5" stroke="#ffd0bd" stroke-width="2" /><path d="M66 36q12-8 21 4-8 8-19 3Z" fill={leaf} /><circle cx="64" cy="46" r="5" fill="#ffb21c" /><path d="M22 44h76q-2 31-30 32H52Q24 75 22 44Z" fill="#23577a" /><path d="M29 54q31 9 62 0" stroke="#6da3c4" stroke-width="3" fill="none" /></>
  ) },
  beer: { bg: '#a8c7dc', draw: () => (
    <><ellipse cx="60" cy="78" rx="28" ry="4.500" fill={ink} opacity="0.14" /><path d="M78 38h8q9 0 9 9v11q0 9-9 9h-8" stroke="#dfeaf0" stroke-width="6" fill="none" /><path d="M36 28h44v44q0 6-6 6H42q-6 0-6-6Z" fill="#ffb21c" /><path d="M46 40v28M58 40v28M70 40v28" stroke="#ffd97a" stroke-width="4" stroke-linecap="round" /><path d="M32 32q-3-10 8-11 5-9 15-4 9-7 17 1 13-2 12 9 0 8-8 7-3 7-9 1-5 6-11 0-6 6-11 0-10 5-13-3Z" fill="#fffaf0" /></>
  ) },
  market: { bg: '#c9d59a', draw: () => (
    <><ellipse cx="60" cy="80" rx="40" ry="4.500" fill={ink} opacity="0.12" /><rect x="29" y="38" width="62" height="42" fill={cream} /><rect x="29" y="58" width="62" height="22" fill="#8a5a3b" /><path d="M24 40 31 20h58l7 20Z" fill="#fffaf0" /><path d="M24 40 31 20h11l-3 20ZM53 20h12v20H52ZM77 20h12l7 20H81Z" fill={red} /><path d="M24 40a7.300 6 0 0 0 14.500 0 7.300 6 0 0 0 14.500 0 7.300 6 0 0 0 14 0 7.300 6 0 0 0 14.500 0 7.300 6 0 0 0 14.500 0Z" fill="#e9c9b4" /><circle cx="40" cy="55" r="5" fill="#ffb21c" /><circle cx="51" cy="55" r="5" fill={red} /><circle cx="62" cy="55" r="5" fill={leaf} /><path d="M70 58q0-12 6-12t6 12Z" fill={crust} /></>
  ) },
};

/** A drawing of what a restaurant serves, for places without a photo of their own. */
export function FoodArt({ kind, class: cls = '' }: { kind: Kind; class?: string }) {
  const { bg, draw: Draw } = ART[kind];
  return (
    <svg class={`photo food-art ${cls}`} viewBox="0 0 120 90" preserveAspectRatio="xMidYMid slice" style={{ background: bg }} aria-hidden="true" focusable="false">
      <circle cx="60" cy="48" r="52" fill="#fff" opacity="0.22" />
      <Draw />
    </svg>
  );
}
