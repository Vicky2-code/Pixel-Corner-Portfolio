export type Client = {
  id: number
  name: string
  company: string
  email: string
  total: number
  status: 'Active' | 'Inactive'
}

export type Invoice = {
  id: string
  client: string
  amount: number
  status: 'Paid' | 'Pending' | 'Overdue'
  date: string
  due: string
}

export const CLIENTS: Client[] = [
  { id: 1, name: 'Rohit Verma', company: 'Verma Traders', email: 'rohit@vermatraders.com', total: 185000, status: 'Active' },
  { id: 2, name: 'Neha Gupta', company: 'Bloom Interiors', email: 'neha@bloom.in', total: 92000, status: 'Active' },
  { id: 3, name: 'Suresh Nair', company: 'Nair Logistics', email: 'suresh@nairlogistics.in', total: 214000, status: 'Active' },
  { id: 4, name: 'Kavita Joshi', company: 'Joshi & Sons', email: 'kavita@joshi.in', total: 64000, status: 'Inactive' },
  { id: 5, name: 'Imran Shaikh', company: 'Shaikh Textiles', email: 'imran@shaikhtex.in', total: 156000, status: 'Active' },
]

export const INVOICES: Invoice[] = [
  { id: 'INV-1042', client: 'Verma Traders', amount: 48000, status: 'Paid', date: '2026-07-28', due: '2026-08-12' },
  { id: 'INV-1041', client: 'Bloom Interiors', amount: 32000, status: 'Pending', date: '2026-07-25', due: '2026-08-09' },
  { id: 'INV-1040', client: 'Nair Logistics', amount: 76000, status: 'Paid', date: '2026-07-22', due: '2026-08-06' },
  { id: 'INV-1039', client: 'Shaikh Textiles', amount: 54000, status: 'Overdue', date: '2026-07-15', due: '2026-07-30' },
  { id: 'INV-1038', client: 'Joshi & Sons', amount: 21000, status: 'Paid', date: '2026-07-12', due: '2026-07-27' },
  { id: 'INV-1037', client: 'Verma Traders', amount: 39000, status: 'Pending', date: '2026-07-10', due: '2026-07-25' },
]

export const MONTHLY_REVENUE = [
  { month: 'Feb', amount: 98000 },
  { month: 'Mar', amount: 112000 },
  { month: 'Apr', amount: 104000 },
  { month: 'May', amount: 128000 },
  { month: 'Jun', amount: 121000 },
  { month: 'Jul', amount: 142000 },
]

export function money(n: number) {
  return '₹' + n.toLocaleString('en-IN')
}
