import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import QuotasCard from './QuotasCard';

vi.mock('../../common/axios', () => ({
  axiosInstance: {
    get: vi.fn(() => Promise.resolve({ data: { result: { config: { enabled: true } } } })),
  },
}));

describe('QuotasCard', () => {
  // The first switch is in QuotasCard, the other two are in QuotaRow (QuotaControls)
  it.each(['Enable quotas', 'Enable Memory quota', 'Enable Disk Space quota'])(
    'has a switch with the accessible name "%s"',
    async (name) => {
      render(<QuotasCard />);

      expect(await screen.findByRole('switch', { name })).toBeInTheDocument();
    }
  );
});
