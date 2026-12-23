import { diaryState, lastWords, penState, finishSentence, progress, segmentProblem } from '../../src/features/diary/diary';
import { nz2027 } from '../../src/trips/nz-2027';

const nz = (iso: string) => new Date(`${iso}+13:00`); // NZDT in late March
const d3 = nz2027.days[2]; // 2027-03-28

describe('when a day’s diary can be written and read (NZ time)', () => {
  test('before that day: not open yet', () => expect(diaryState(nz2027, d3, nz('2027-03-27T23:59:00')).phase).toBe('upcoming'));
  test('during that day until 21:00: open for writing', () => {
    const s = diaryState(nz2027, d3, nz('2027-03-28T08:00:00'));
    expect(s.phase).toBe('open');
    expect(s.closeTime).toBe('21:00');
  });
  test('from 21:00: sealed and readable by everyone', () => expect(diaryState(nz2027, d3, nz('2027-03-28T21:00:00')).phase).toBe('sealed'));
  test('a day can close later than usual', () => {
    const late = { ...d3, diaryCloseTime: '23:30' };
    expect(diaryState(nz2027, late, nz('2027-03-28T22:00:00')).phase).toBe('open');
  });
});

describe('only the last ten characters are shown', () => {
  test('the end of the last part, marked as cut off', () => {
    expect(lastWords('早上冰川停飛。大家去吃了漢堡！結果每人都吃了兩個')).toBe('…結果每人都吃了兩個'.replace('…', '…！'));
    expect([...lastWords('很'.repeat(80))]).toHaveLength(11);
  });
  test('line breaks become spaces, and ten characters or fewer show whole', () => {
    expect(lastWords('第一行\n第二行')).toBe('第一行 第二行');
    expect(lastWords('')).toBe('');
  });
});

test('how much is written so far: people and characters, spaces not counted', () => {
  expect(progress([{ authorUid: 'a', text: '天氣 很好' }, { authorUid: 'b', text: '出發' }, { authorUid: 'a', text: '到了\n' }])).toEqual({ people: 2, chars: 8 });
});

describe('one pen, one writer at a time', () => {
  const now = new Date('2027-03-28T10:00:00Z');
  const later = new Date(now.getTime() + 60_000);
  test('free when nobody holds it or the holder went idle', () => {
    expect(penState(null, 'u1', now)).toBe('free');
    expect(penState({ uid: 'u2', expiresAt: now }, 'u1', later)).toBe('free');
  });
  test('mine, or someone else’s', () => {
    expect(penState({ uid: 'u1', expiresAt: later }, 'u1', now)).toBe('mine');
    expect(penState({ uid: 'u2', expiresAt: later }, 'u1', now)).toBe('taken');
  });
});

test('a part is 10 to 200 characters', () => {
  expect(segmentProblem('太短了')).toMatch(/至少 10 個字/);
  expect(segmentProblem('剛好十個字的一段話啊')).toBeNull();
  expect(segmentProblem('字'.repeat(201))).toMatch(/200/);
});

test('a part left hanging gets its full stop, so the next writer starts a new sentence', () => {
  expect(finishSentence('大家都睡著了')).toBe('大家都睡著了。');
  expect(finishSentence('然後我們就出發了， ')).toBe('然後我們就出發了。');
  expect(finishSentence('Best day ever')).toBe('Best day ever.');
});

test('a part that already has an ending keeps it', () => {
  for (const t of ['太好吃了！', '真的嗎？', '等等…', '他說「走吧」', '好開心～', '超美的😍']) expect(finishSentence(t)).toBe(t);
});
