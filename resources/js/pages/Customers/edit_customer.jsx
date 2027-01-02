
import { update } from '@/actions/App/Http/Controllers/CustomerController';
import { Head, useForm } from '@inertiajs/react'
import { Plus } from 'lucide-react'
const inputClass =
    'mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white'

function edit_customer({customer}) {
     const {data, setData, submit, processing, patch} = useForm(
            {
                'name' : customer.name,
                'phone' : customer.phone, 
                'email': customer.email,
                'company_name' : customer.company_name,
                'designation' : customer.designation,
                'city' : customer.city,
                'source' : customer.source,
                'status' : customer.status,
                'assigned_to' : customer.assigned_to,
                'address' : customer.address,
                'notes': customer.notes,
            }
        );
    
        const handlesubmit =(e)=>{
            e.preventDefault();
            patch(update(customer))
            
        }
  return (
    <div>
         <Head title="Edit Customer" />
         <div className="mx-auto max-w-5xl p-4 sm:p-6">
                <div className="mb-6">
                    <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
                        Add New Customer
                    </h1>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Enter the customer information below
                    </p>
                </div>

                <form onSubmit={handlesubmit} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6 dark:border-gray-800 dark:bg-gray-950">
                    <div className="grid gap-5 md:grid-cols-2">
                        <div>
                            <label htmlFor="name" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                Full Name <xspan className="text-red-500">*</xspan>
                            </label>
                            <input
                                id="name"
                                name="name"
                                value={data.name}
                                onChange={(e)=>setData('name', e.target.value)}
                                type="text"
                                aria-required="true"
                                placeholder="Customer's full name"
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label htmlFor="phone" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                Phone <span className="text-red-500">*</span>
                            </label>
                            <input
                                id="phone"
                                name="phone"
                                onChange={(e)=>setData('phone', e.target.value)}
                                value={data.phone}
                                type="text"
                                aria-required="true"
                                placeholder="01XXXXXXXXX"
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                Email
                            </label>
                            <input
                                id="email"
                                name="email"
                                value={data.email}
                                onChange={(e)=>setData('email', e.target.value)}
                                type="email"
                                placeholder="customer@example.com"
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label htmlFor="company_name" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                Company Name
                            </label>
                            <input
                                id="company_name"
                                name="company_name"
                                value={data.company_name}
                                type="text"
                                onChange={(e)=>setData('company_name', e.target.value)}
                                placeholder="Company name"
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label htmlFor="designation" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                Designation
                            </label>
                            <input
                                id="designation"
                                name="designation"
                                type="text"
                                value={data.designation}
                                onChange={(e)=>setData('designation', e.target.value)}
                                placeholder="Designation"
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label htmlFor="city" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                City
                            </label>
                            <input
                                id="city"
                                name="city"
                                value={data.city}
                                onChange={(e)=>setData('city', e.target.value)}
                                type="text"
                                placeholder="City"
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label htmlFor="source" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                Source
                            </label>
                            <select onChange={(e)=>setData('source', e.target.value)} value={data.source} id="source" name="source" defaultValue="" className={inputClass}>

                                <option value="" disabled>Select source</option>
                                <option value="Facebook">Facebook</option>
                                <option value="Website">Website</option>
                                <option value="Referral">Referral</option>
                                <option value="Walk-in">Walk-in</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="status" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                Status <span className="text-red-500">*</span>
                            </label>
                            <select
                                id="status"
                                name="status"
                                onChange={(e)=>setData('status', e.target.value)}
                                value={data.status}
                                aria-required="true"
                                defaultValue="Active"
                                className={inputClass}
                            >
                                <option disabled selected >-----</option>
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="assigned_to" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                Assigned Staff
                            </label>
                            <select
                                id="assigned_to"
                                value={data.assigned_to}
                                onChange={(e)=>setData('assigned_to', e.target.value)}
                                name="assigned_to"
                                defaultValue=""
                                className={inputClass}
                            >
                                <option value="" disabled>Select staff</option>
                                <option value="1">Sumon</option>
                            </select>
                        </div>

                        <div className="md:col-span-2">
                            <label htmlFor="address" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                Address
                            </label>
                            <textarea
                                id="address"
                                value={data.address}
                                name="address"
                                onChange={(e)=>setData('address', e.target.value)}
                                rows={4}
                                placeholder="Address"
                                className={inputClass}
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label htmlFor="notes" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                Notes
                            </label>
                            <textarea
                                id="notes"
                                name="notes"
                                value={data.notes}
                                onChange={(e)=>setData('notes', e.target.value)}
                                rows={4}
                                placeholder="Notes"
                                className={inputClass}
                            />
                        </div>
                    </div>

                    <div className="mt-6 flex justify-end gap-3">
                        <button
                            type="button"
                            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 dark:border-gray-700 dark:text-gray-300"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-black px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-black/25 transition hover:bg-gray-800 hover:shadow-lg hover:shadow-black/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-500 focus-visible:ring-offset-2 dark:bg-white dark:text-black dark:shadow-white/20 dark:hover:bg-gray-200 dark:focus-visible:ring-gray-300 dark:focus-visible:ring-offset-gray-950"
                        >
                            <Plus className="size-4" aria-hidden="true" />
                           {processing ? 'proceessing...': ' Update Employee'}
                        </button>
                    </div>
                </form>
            </div>
    </div>
  )
}

export default edit_customer