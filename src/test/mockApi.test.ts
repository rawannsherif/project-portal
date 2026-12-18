import { afterEach, describe, expect, it, vi } from 'vitest';
import { login } from '../api/mockApi';

afterEach(() => vi.restoreAllMocks());

describe('mock API authentication', () => {
  it('signs in Sara even when the mock network failure would otherwise occur', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);

    await expect(login('sara')).resolves.toEqual({
      id: 'u1',
      username: 'sara',
      name: 'Sara Mahmoud',
      role: 'admin',
    });
  });
});
