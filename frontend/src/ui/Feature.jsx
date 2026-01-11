import React from "react";
import {
  AiOutlineTruck,
  AiOutlineSafetyCertificate,
  AiOutlineCreditCard,
  AiOutlineCustomerService,
} from "react-icons/ai";

const Feature = () => {
  return (
    <section className="py-14 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

          {/* Free Shipping */}
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
              <AiOutlineTruck className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">Free Shipping</h3>
              <p className="text-sm text-gray-500">On orders over $100</p>
            </div>
          </div>

          {/* Secure Payment */}
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
              <AiOutlineCreditCard className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">Secure Payment</h3>
              <p className="text-sm text-gray-500">100% safe transactions</p>
            </div>
          </div>

          {/* Warranty */}
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
              <AiOutlineSafetyCertificate className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">Warranty</h3>
              <p className="text-sm text-gray-500">Genuine products only</p>
            </div>
          </div>

          {/* Support */}
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-pink-100 rounded-full flex items-center justify-center">
              <AiOutlineCustomerService className="h-6 w-6 text-pink-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">24/7 Support</h3>
              <p className="text-sm text-gray-500">Dedicated customer care</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Feature;
