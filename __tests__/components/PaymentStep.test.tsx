import { render, screen, fireEvent } from '@testing-library/react'
import { PaymentStep } from '@/components/checkout/PaymentStep'

jest.mock('react-hot-toast', () => ({ __esModule: true, default: { success: jest.fn() } }))

describe('PaymentStep (COD / Bank Transfer)', () => {
  const onComplete = jest.fn()
  beforeEach(() => onComplete.mockClear())

  const btn = () => screen.getByTestId('pay-btn')

  it('offers both methods and disables the button until one is chosen', () => {
    render(<PaymentStep onComplete={onComplete} />)
    expect(screen.getByText('Cash on Delivery (COD)')).toBeInTheDocument()
    expect(screen.getByText('Bank Transfer')).toBeInTheDocument()
    expect(btn()).toBeDisabled()
    expect(btn()).toHaveTextContent('Select a Payment Method')
    fireEvent.click(btn())
    expect(onComplete).not.toHaveBeenCalled()
  })

  it('completes with "cod" and hides bank details', () => {
    render(<PaymentStep onComplete={onComplete} />)
    fireEvent.click(screen.getByLabelText(/Cash on Delivery/i))
    expect(btn()).toHaveTextContent('Place Order (Pay on Delivery)')
    expect(screen.queryByText('Bank Account Details')).not.toBeInTheDocument()
    fireEvent.click(btn())
    expect(onComplete).toHaveBeenCalledWith('cod')
  })

  it('shows bank details, copies the IBAN, and completes with "bank_transfer"', () => {
    const writeText = jest.fn()
    Object.assign(navigator, { clipboard: { writeText } })
    render(<PaymentStep onComplete={onComplete} />)
    fireEvent.click(screen.getByLabelText(/Bank Transfer/i))
    expect(screen.getByText('Bank Account Details')).toBeInTheDocument()
    expect(screen.getByText('PK00MEZN0001234567890')).toBeInTheDocument()
    fireEvent.click(screen.getByTitle('Copy IBAN'))
    expect(writeText).toHaveBeenCalledWith('PK00MEZN0001234567890')
    expect(btn()).toHaveTextContent('Place Order (Bank Transfer)')
    fireEvent.click(btn())
    expect(onComplete).toHaveBeenCalledWith('bank_transfer')
  })

  it('switching from bank transfer to COD hides bank details', () => {
    render(<PaymentStep onComplete={onComplete} />)
    fireEvent.click(screen.getByLabelText(/Bank Transfer/i))
    fireEvent.click(screen.getByLabelText(/Cash on Delivery/i))
    expect(screen.queryByText('Bank Account Details')).not.toBeInTheDocument()
  })
})
