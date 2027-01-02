
import { destroy, edit } from '@/actions/App/Http/Controllers/CustomerController'
import { Head, Link } from '@inertiajs/react'
import { Pencil, Trash2 } from 'lucide-react'

const formatValue = (value) => {
    if (value === null || value === undefined || value === '') {
        return '-'
    }

    return String(value)
}

const formatDate = (value) => {
    if (!value) {
        return '-'
    }

    return new Date(value).toLocaleString()
}

export default function CustomersIndex({ customersData = [] }) {
    return (
        <>
            <Head title="Manage Customers" />

            <div className="mx-auto max-w-[1600px] p-4 sm:p-6">
                <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
                            Manage Customers
                        </h1>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            View and manage all customer information.
                        </p>
                    </div>
                    <div className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-600 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-300">
                        Total customers:{' '}
                        <span className="font-semibold text-gray-900 dark:text-white">
                            {customersData.length}
                        </span>
                    </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-950">
                    <div className="overflow-hidden">
                        <table className="w-full table-fixed border-collapse text-left text-[10px]">
                            <colgroup>
                                {Array.from({ length: 14 }, (_, index) => (
                                    <col key={index} />
                                ))}
                                <col className="w-[92px]" />
                            </colgroup>
                            <thead className="bg-gray-50 dark:bg-gray-900">
                                <tr>
                                    {[
                                        'ID',
                                        'Full Name',
                                        'Phone',
                                        'Email',
                                        'Company Name',
                                        'Designation',
                                        'City',
                                        'Source',
                                        'Status',
                                        'Assigned Staff',
                                        'Address',
                                        'Notes',
                                        'Created At',
                                        'Updated At',
                                        'Actions',
                                    ].map((heading) => (
                                        <th
                                            key={heading}
                                            scope="col"
                                            title={heading}
                                            className="overflow-hidden border-b border-gray-200 px-1.5 py-2 text-[9px] font-semibold tracking-wide text-gray-600 uppercase text-ellipsis whitespace-nowrap dark:border-gray-800 dark:text-gray-300"
                                        >
                                            {heading}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                                {customersData.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={15}
                                            className="px-4 py-12 text-center text-sm text-gray-500 dark:text-gray-400"
                                        >
                                            No customers found.
                                        </td>
                                    </tr>
                                ) : (
                                    customersData.map((customer) => (
                                        <tr
                                            key={customer.id}
                                            className="transition hover:bg-gray-50/70 dark:hover:bg-gray-900/70"
                                        >
                                            <td
                                                title={formatValue(customer.id)}
                                                className="overflow-hidden px-1.5 py-2 font-medium text-gray-900 text-ellipsis whitespace-nowrap dark:text-white"
                                            >
                                                {formatValue(customer.id)}
                                            </td>
                                            <td
                                                title={formatValue(customer.name)}
                                                className="overflow-hidden px-1.5 py-2 text-gray-700 text-ellipsis whitespace-nowrap dark:text-gray-200"
                                            >
                                                {formatValue(customer.name)}
                                            </td>
                                            <td
                                                title={formatValue(customer.phone)}
                                                className="overflow-hidden px-1.5 py-2 text-gray-700 text-ellipsis whitespace-nowrap dark:text-gray-200"
                                            >
                                                {formatValue(customer.phone)}
                                            </td>
                                            <td
                                                title={formatValue(customer.email)}
                                                className="overflow-hidden px-1.5 py-2 text-gray-700 text-ellipsis whitespace-nowrap dark:text-gray-200"
                                            >
                                                {formatValue(customer.email)}
                                            </td>
                                            <td
                                                title={formatValue(customer.company_name)}
                                                className="overflow-hidden px-1.5 py-2 text-gray-700 text-ellipsis whitespace-nowrap dark:text-gray-200"
                                            >
                                                {formatValue(customer.company_name)}
                                            </td>
                                            <td
                                                title={formatValue(customer.designation)}
                                                className="overflow-hidden px-1.5 py-2 text-gray-700 text-ellipsis whitespace-nowrap dark:text-gray-200"
                                            >
                                                {formatValue(customer.designation)}
                                            </td>
                                            <td
                                                title={formatValue(customer.city)}
                                                className="overflow-hidden px-1.5 py-2 text-gray-700 text-ellipsis whitespace-nowrap dark:text-gray-200"
                                            >
                                                {formatValue(customer.city)}
                                            </td>
                                            <td
                                                title={formatValue(customer.source)}
                                                className="overflow-hidden px-1.5 py-2 text-gray-700 text-ellipsis whitespace-nowrap dark:text-gray-200"
                                            >
                                                {formatValue(customer.source)}
                                            </td>
                                            <td className="overflow-hidden px-1.5 py-2">
                                                <span
                                                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                                                        customer.status === 'Active'
                                                            ? 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300'
                                                            : 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                                                    }`}
                                                >
                                                    {formatValue(customer.status)}
                                                </span>
                                            </td>
                                            <td
                                                title={formatValue(customer.assigned_to)}
                                                className="overflow-hidden px-1.5 py-2 text-gray-700 text-ellipsis whitespace-nowrap dark:text-gray-200"
                                            >
                                                {formatValue(customer.assigned_to)}
                                            </td>
                                            <td
                                                title={formatValue(customer.address)}
                                                className="overflow-hidden px-1.5 py-2 text-gray-700 dark:text-gray-200"
                                            >
                                                <span className="line-clamp-2 break-all">
                                                    {formatValue(customer.address)}
                                                </span>
                                            </td>
                                            <td
                                                title={formatValue(customer.notes)}
                                                className="overflow-hidden px-1.5 py-2 text-gray-700 dark:text-gray-200"
                                            >
                                                <span className="line-clamp-2 break-all">
                                                    {formatValue(customer.notes)}
                                                </span>
                                            </td>
                                            <td
                                                title={formatDate(customer.created_at)}
                                                className="overflow-hidden px-1.5 py-2 text-gray-700 text-ellipsis whitespace-nowrap dark:text-gray-200"
                                            >
                                                {formatDate(customer.created_at)}
                                            </td>
                                            <td
                                                title={formatDate(customer.updated_at)}
                                                className="overflow-hidden px-1.5 py-2 text-gray-700 text-ellipsis whitespace-nowrap dark:text-gray-200"
                                            >
                                                {formatDate(customer.updated_at)}
                                            </td>
                                            <td className="bg-white px-1 py-2 dark:bg-gray-950">
                                                <div className="flex items-center justify-center gap-2">
                                                    <Link 
                                                    href={edit(customer)}
                                                        
                                                        aria-label={`Edit ${customer.name ?? 'customer'}`}
                                                        className="inline-flex size-7 items-center justify-center rounded-md border border-blue-200 text-blue-600 transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-blue-900 dark:text-blue-400 dark:hover:bg-blue-950"
                                                    >
                                                        <Pencil className="size-4" />
                                                    </Link>
                                                    <Link
                                                        href={destroy(customer)}
                                                        aria-label={`Delete ${customer.name ?? 'customer'}`}
                                                        className="inline-flex size-7 items-center justify-center rounded-md border border-red-200 text-red-600 transition hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950"
                                                    >
                                                        <Trash2 className="size-4" />
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    )
}