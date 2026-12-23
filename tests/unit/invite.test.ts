import { inviteLink } from '../../src/features/info/invite';
import { parseInviteCode } from '../../src/lib/session';

test('an invite link opens the join page with the code already in it', () => {
  const link = inviteLink('NZ27-KIWI', 'https://app.example');
  expect(link).toBe('https://app.example/#/join/NZ27-KIWI');
  expect(parseInviteCode(link.split('/#/join/')[1])?.tripId).toBe('nz-2027');
});
