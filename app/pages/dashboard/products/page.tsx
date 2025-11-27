"use client";
import { Button } from "@/app/components/ui/button";
// import { GetProducts } from "@/app/services/productService";
// import { useState } from "react";


export default function Products() {

  // const [searchData, setSeachData] = useState({
  //   search: '',
  //   limit: 5,
  //   code: '',
  //   categoryId: 1,
  //   priceMin: 100,
  //   priceMax: 1000,
  //   stockMin: 100,
  //   discountType: 1,
  //   taxType: ''
  // })

  // const { isLoading, data, isError, error } = GetProducts(searchData)

  return (
    <>
      <div className='h-screen p-4 m-4'>
        <div className='flex flex-row flex-wrap gap-4 justify-between'>
          <div>
            <h1 className='text-3xl font-bold mb-4'>View Products</h1>
          </div>
          <div>
            <Button
              className='p-3 bg-green-500 text-white rounded-md cursor-pointer'
            // onClick={AddModal}
            >Add Product
            </Button>
          </div>
          <div>
        {/* {!isLoading && data && ( */}
          <div className="overflow-x-auto mt-4">
            <table className="min-w-full bg-white border border-gray-200 rounded shadow">
              <thead>
                <tr className="bg-gray-100 text-gray-700 text-left text-sm uppercase">
                  <th className="py-2 px-4 border-b">Product ID</th>
                  <th className="py-2 px-4 border-b">Product Name</th>
                  <th className="py-2 px-4 border-b">Category Id</th>
                  <th className="py-2 px-4 border-b">Price</th>
                  <th className="py-2 px-4 border-b">Product Stock</th>
                  <th className="py-2 px-4 border-b">Discount Type</th>
                  <th className="py-2 px-4 border-b">Discount Value</th>
                  <th className="py-2 px-4 border-b">Tax Type</th>
                  <th className="py-2 px-4 border-b">Tax Value</th>
                  <th className="py-2 px-4 border-b text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {/* {data?.categories?.map((cat: any) => (
                  <tr key={cat.id} className="hover:bg-gray-50">
                    <td className="py-2 px-4 border-b">{cat.id}</td>
                    <td className="py-2 px-4 border-b">{cat.name}</td>
                    <td className="py-2 px-4 border-b text-center">
                      <button
                        // onClick={() => handleEdit(cat.id)}
                        className="text-white bg-blue-600 px-3 py-2 rounded-md mr-4 cursor-pointer hover:px-4 hover-py-3"
                      >
                        Edit
                      </button>
                      <button
                        // onClick={() => handleDelete(cat.id)}
                        className="text-white bg-red-600 px-3 py-2 rounded-md cursor-pointer hover:px-4 hover-py-3"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))} */}
              </tbody>
            </table>
          </div>
         {/* )}  */}
      </div>
        </div>
      </div>
    </>
  );
}