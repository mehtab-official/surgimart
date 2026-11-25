import { render, screen, act } from '@testing-library/react'
import CheckoutPage from '@/app/checkout/page'

const push = jest.fn()
jest.mock('next/navigation', () => ({ useRouter: () => ({ push }) }))

// /checkout is now an RFQ landing page (showcase site); the COD / bank-transfer flow lives in PaymentStep.
describe('CheckoutPage (RFQ redirect)', () => {
  beforeEach(() => { jest.useFakeTimers(); push.mockClear() })
  afterEach(() => jest.useRealTimers())

  it('explains RFQ-only and links to /quote and /shop', () => {
    render(<CheckoutPage />)
    expect(screen.getByText('Direct Inquiries & RFQ Only')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Request Bulk Quote/i })).toHaveAttribute('href', '/quote')
    expect(screen.getByRole('link', { name: /Browse Instruments/i })).toHaveAttribute('href', '/shop')
  })

  it('redirects to /quote after 2.5s, not before', () => {
    render(<CheckoutPage />)
    act(() => { jest.advanceTimersByTime(2400) })
    expect(push).not.toHaveBeenCalled()
    act(() => { jest.advanceTimersByTime(200) })
    expect(push).toHaveBeenCalledWith('/quote')
  })

  it('cancels the redirect on unmount', () => {
    const { unmount } = render(<CheckoutPage />)
    unmount()
    act(() => { jest.advanceTimersByTime(5000) })
    expect(push).not.toHaveBeenCalled()
  })
})
