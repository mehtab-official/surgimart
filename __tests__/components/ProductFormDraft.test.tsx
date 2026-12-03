import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { ProductForm } from '@/components/admin/ProductForm'
import { uploadMediaDirectly } from '@/lib/media'

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: jest.fn(), refresh: jest.fn(), back: jest.fn() }),
}))
jest.mock('@/lib/media', () => ({
  ...jest.requireActual('@/lib/media'),
  uploadMediaDirectly: jest.fn(),
}))

beforeEach(() => {
  sessionStorage.clear()
  jest.clearAllMocks()
})

it('restores an uploaded image and the unsaved fields after remount, then clears the draft after saving', async () => {
  jest.mocked(uploadMediaDirectly).mockResolvedValue({
    url: 'https://res.cloudinary.com/demo/image/upload/test.png',
    isVideo: false,
  })
  global.fetch = jest.fn().mockResolvedValue({ ok: true })
  const { container, unmount } = render(<ProductForm />)

  fireEvent.change(screen.getByPlaceholderText('e.g. Surgical Hemostatic Kelly Forceps 14cm'), { target: { value: 'Test forceps' } })
  fireEvent.change(screen.getByPlaceholderText('surgical-kelly-forceps-14cm'), { target: { value: 'custom-slug' } })
  fireEvent.change(container.querySelector('select[name="category"]')!, { target: { value: 'General Surgery' } })
  fireEvent.change(container.querySelector('input[type="file"]')!, {
    target: { files: [{ name: 'test.png', type: 'image/png' }] },
  })
  await screen.findByAltText('Preview')
  unmount()

  render(<ProductForm />)
  expect(screen.getByPlaceholderText('e.g. Surgical Hemostatic Kelly Forceps 14cm')).toHaveValue('Test forceps')
  expect(screen.getByPlaceholderText('surgical-kelly-forceps-14cm')).toHaveValue('custom-slug')
  expect(screen.getByAltText('Preview')).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Publish Instrument' }))
  await waitFor(() => expect(global.fetch).toHaveBeenCalled())
  await waitFor(() => expect(sessionStorage.getItem('surgimart-product-draft:new')).toBeNull())
})
