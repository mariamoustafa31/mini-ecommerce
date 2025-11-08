"use client";
import { useProfileData } from "@/features/dashboard";

export default function Profiles() {
  const checkoutInfo = useProfileData();

  if (!checkoutInfo)
    return (
      <div className="flex items-center justify-center h-screen ">
        <p className="text-gray-500 text-lg">No checkout data found.</p>
      </div>
    );

  return (
    <div className="min-h-screen  flex flex-col items-center py-16 px-6">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-2xl p-8 border border-gray-200">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Customer Dashboard
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="text-sm text-gray-500">Email</label>
            <p className="text-base font-medium text-gray-800">
              {checkoutInfo.email}
            </p>
          </div>

          <div>
            <label className="text-sm text-gray-500">Full Name</label>
            <p className="text-base font-medium text-gray-800">
              {checkoutInfo.firstName} {checkoutInfo.lastName}
            </p>
          </div>

          <div>
            <label className="text-sm text-gray-500">Country</label>
            <p className="text-base font-medium text-gray-800">
              {checkoutInfo.country}
            </p>
          </div>

          <div>
            <label className="text-sm text-gray-500">City</label>
            <p className="text-base font-medium text-gray-800">
              {checkoutInfo.city}
            </p>
          </div>

          <div>
            <label className="text-sm text-gray-500">Address</label>
            <p className="text-base font-medium text-gray-800">
              {checkoutInfo.address}
            </p>
          </div>

          <div>
            <label className="text-sm text-gray-500">Phone</label>
            <p className="text-base font-medium text-gray-800">
              {checkoutInfo.phone}
            </p>
          </div>

          {checkoutInfo.notes && (
            <div className="sm:col-span-2">
              <label className="text-sm text-gray-500">Notes</label>
              <p className="text-base font-medium text-gray-800 bg-gray-50 p-3 rounded-md border border-gray-200">
                {checkoutInfo.notes}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
