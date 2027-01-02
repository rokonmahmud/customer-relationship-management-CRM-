<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use Illuminate\Http\Request;

class CustomerController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $customersData = Customer::all();

        return inertia('Customers/index', ['customersData' => $customersData]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return inertia('Customers/create_customer');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        Customer::create([
            'name' => $request['name'],
            'phone' => $request['phone'],
            'email' => $request['email'],
            'company_name' => $request['company_name'],
            'designation' => $request['designation'],
            'city' => $request['city'],
            'source' => $request['source'],
            'status' => $request['status'],
            'assigned_to' => $request['assigned_to'],
            'address' => $request['address'],
            'notes' => $request['notes'],
        ]);

        return to_route('customers.index');
    }

    /**
     * Display the specified resource.
     */
    public function show(Customer $customer)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Customer $customer)
    {
        return inertia('Customers/edit_customer', ['customer' => $customer]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Customer $customer)
    {
        $customer->update([
            'name' => $request['name'],
            'phone' => $request['phone'],
            'email' => $request['email'],
            'company_name' => $request['company_name'],
            'designation' => $request['designation'],
            'city' => $request['city'],
            'source' => $request['source'],
            'status' => $request['status'],
            'assigned_to' => $request['assigned_to'],
            'address' => $request['address'],
            'notes' => $request['notes'],
        ]);

        return to_route('customers.index');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Customer $customer)
    {
        $customer->delete();

        return to_route('customers.index');

    }
}
