"use client";

import { CreateCategory, DeleteCategory, GetCategories } from '@/app/services/categoryService';
import { useState } from 'react';
import { useDebounce } from '@/app/hooks/useDebounce';
import { useParams } from 'next/navigation';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { useQueryClient } from '@tanstack/react-query';
import { UpdateCategory } from '@/app/services/categoryService';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { categorySchema } from '@/app/schemas/categorySchema';
import z from 'zod';

export default function Categories() {
  const { pageno } = useParams()
  const page = Number(pageno) || 1
  const queryClient = useQueryClient()
  const router = useRouter()

  const [successMsg, setSuccessMsg] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    categoryId: 0,
    categoryName: '',
    code: ''
  })
  const [filter, setFilter] = useState({
    search: '',
    limit: 5,
  })
 const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({})

  const debounceValue = useDebounce(filter.search, 1000)
  const { data, isLoading } = GetCategories(page, debounceValue, filter.limit);
  const { mutate, isPending: createPending } = CreateCategory()
  const { mutate: updateCategory, isPending: updatePending } = UpdateCategory()
  const { mutate: categoryDelete } = DeleteCategory()

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLButtonElement>) => {
    const { name, value } = e.target;
    setFilter((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLButtonElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
    setFormErrors({})
    setErrorMsg('')
    setSuccessMsg('')
  }


  console.log("Data", data)
  const totalPages = data?.categories?.totalPages || 1

  const handleNextPage = () => {
    if (page < totalPages) {
      router.push(`/dashboard/categories?page=${page + 1}`);
    }
  };

  const handlePreviousPage = () => {
    if (page > 1) {
      router.push(`/dashboard/categories?page=${page - 1}`);

    }
  };
  const AddModal = () => {
    console.log("Clicked Add Category");
    setSuccessMsg('')
    setErrorMsg('')
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
  }

  // if (isError) {
  //   setErrorMsg(error.message || "Error to fetch categories")
  // }

  const handleEdit = (id: number) => {
    setIsModalOpen(true);
    setSuccessMsg('');
    setErrorMsg('');
    setIsEditing(true);

    const selectedCategory = data?.categories?.find((cat: any) => cat.id === id);

    if (selectedCategory) {
      setFormData({
        categoryId: selectedCategory.id,
        categoryName: selectedCategory.name,
        code: selectedCategory.code,
      });
    }
  };

  const handleDelete = (id: number) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this country?')
    if (!confirmDelete) return

    categoryDelete(id, {
      onSuccess: (response: any) => {
        setSuccessMsg(response?.message)
        queryClient.invalidateQueries({ queryKey: ['categories'] })
        setErrorMsg('')
        setIsEditing(false)
      },
      onError: (error: any) => {
        if (axios.isAxiosError(error)) {
          setSuccessMsg('')
          setErrorMsg(error.response?.data.message)
        } else {
          setSuccessMsg('')
          setErrorMsg(error.response?.data.message || error.response?.data.errors || 'Something went wrong while deleting the category. Please try again.')
        }
      }
    })


  }


  const handleSubmit = () => {
    try {
      categorySchema.parse(formData)
      if (formData.categoryId) {
        updateCategory(formData, {
          onSuccess: (response: any) => {
            setSuccessMsg(response?.message)
            queryClient.invalidateQueries({ queryKey: ['categories'] })
            setErrorMsg('')
            setIsEditing(false)
          },
          onError: (error: any) => {
            if (axios.isAxiosError(error)) {
              setSuccessMsg('')
              setErrorMsg(error.response?.data.message)
            } else {
              setSuccessMsg('')
              setErrorMsg(error.response?.data.message || error.response?.data.errors || 'Something went wrong while creating category. Please try again.')
            }
          }
        })

      }
      else {
        setFormData({
          categoryId: 0,
          categoryName: '',
          code: ''
        })
        mutate(formData, {
          onSuccess: (res: any) => {
            setErrorMsg('')
            setSuccessMsg(res?.message)
            setIsModalOpen(false)
            setFormData({
              categoryId: 0,
              categoryName: '',
              code: ''
            })
            queryClient.invalidateQueries({ queryKey: ['categories'] })
          },
          onError: (error: any) => {
            if (axios.isAxiosError(error)) {
              setSuccessMsg('')
              setErrorMsg(error.response?.data.message || error.response?.data.errors || 'Something went wrong while creating category. Please try again.')
            } else {
              setSuccessMsg('')
              setErrorMsg(error.message || 'Something went wrong. Please try again.')
            }
          }
        })
      }
    }
    catch (err: any) {
      if (err instanceof z.ZodError) {
              const errors: Record<string, string> = {};
              err.issues.forEach((issue) => {
                const key = String(issue.path[0] ?? "");
                if (key && !errors[key]) {
                  errors[key] = issue.message;
                }
              });
              setFormErrors(errors);
    }}
  }


  return (
    <div className='h-screen p-4 m-4'>
      <div className='flex flex-row flex-wrap gap-4 justify-between'>
        <div>
          <h1 className='text-3xl font-bold mb-4'>View Categories</h1>
        </div>
        <div>
          <Button
            className='p-3 bg-green-500 text-white rounded-md cursor-pointer'
            onClick={AddModal}
          >Add Category
          </Button>
        </div>
      </div>

      <div className='flex flex-row flex-wrap gap-4 justify-between mt-4'>
        <div>
          <Input
            type="text"
            placeholder='Search Categories'
            name="search"
            value={filter.search}
            onChange={handleOnChange}
            className='bg-white text-gray-800 rounded-xs w-20px mb-4 p-2 border border-gray-300'
          />
        </div>
        <div>
          <span>Show Entries:</span>
          <select
            name="limit"
            id="limit"
            value={filter.limit}
            onChange={handleOnChange}
            className='bg-white text-gray-800 rounded-xs w-20px ml-4 mb-4 p-2 border border-gray-300'>
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="25">25</option>
            <option value="50">50</option>
          </select>
        </div>
      </div>

      <div>
        {!isLoading && data && (
          <div className="overflow-x-auto mt-4">
            <table className="min-w-full bg-white border border-gray-200 rounded shadow">
              <thead>
                <tr className="bg-gray-100 text-gray-700 text-left text-sm uppercase">
                  <th className="py-2 px-4 border-b">Category ID</th>
                  <th className="py-2 px-4 border-b">Category Name</th>
                  <th className="py-2 px-4 border-b text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {data?.categories?.map((cat: any) => (
                  <tr key={cat.id} className="hover:bg-gray-50">
                    <td className="py-2 px-4 border-b">{cat.id}</td>
                    <td className="py-2 px-4 border-b">{cat.name}</td>
                    <td className="py-2 px-4 border-b text-center">
                      <button
                        onClick={() => handleEdit(cat.id)}
                        className="text-white bg-blue-600 px-3 py-2 rounded-md mr-4 cursor-pointer hover:px-4 hover-py-3"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(cat.id)}
                        className="text-white bg-red-600 px-3 py-2 rounded-md cursor-pointer hover:px-4 hover-py-3"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
           <div className="flex justify-between items-center mt-4">
        <button
          onClick={handlePreviousPage}
          disabled={page === 1}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition duration-200"
        >
          Previous
        </button>
        <span className="text-gray-600">Page {page} of {totalPages}</span>
        <button
          onClick={handleNextPage}
          disabled={page >= totalPages}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition duration-200"
        >
          Next
        </button>
      </div>
      {isModalOpen &&

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white bg-opacity-50">
          <div className="bg-white w-full max-w-md rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center border-b pb-2 mb-4">
              <h2 className="text-xl font-semibold">{isEditing ? 'Edit Category' : 'Add Category'}</h2>
              <button
                onClick={closeModal}
                className="text-gray-500 hover:text-red-500 text-lg font-bold"
              >
                ×
              </button>
            </div>
            <div>
              <div>
                <label htmlFor="categoryName" className="block">
                  Category Name
                </label>
                <input
                  type="text"
                  id="categoryName"
                  name="categoryName"
                  value={formData.categoryName}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-md bg-white text-gray-700"
                  required
                />
              </div>
              {formErrors.categoryName && (
              <p className="text-red-500 text-xs">{formErrors.categoryName}</p>
            )}
              <div>
                <label htmlFor="categoryName" className="block">
                  Category Code
                </label>
                <input
                  type="text"
                  id="code"
                  name="code"
                  value={formData.code}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-md bg-white text-gray-700"
                  required
                />
                
              </div>
              {formErrors.code && (
              <p className="text-red-500 text-xs">{formErrors.code}</p>)}
              <div>
                {successMsg && (
                  <p className="mt-4 text-center text-green-600 font-medium">{successMsg}</p>)
                }

                {errorMsg && (
                  <p className="mt-4 text-center text-red-600 font-medium">{errorMsg}</p>
                )}
              </div>

            </div>
            <div>
              <Button
                className="bg-green-500 hover:bg-green-600 cursor-pointer text-white px-4 py-2 rounded-md font-semibold mt-4 text-right"
                onClick={handleSubmit}
              >
                {createPending || updatePending
                  ? isEditing ?
                    'Updating Category...' : 'Creating Category'
                  : isEditing ? 'Edit Category' : 'Add Category'
                }
              </Button>
            </div>
          </div>
        </div>

      }


      {/* {errorMsg && <p className="text-red-500">{errorMsg}</p>}
      {successMsg && <p className="text-green-500">{successMsg}</p>}

      {!isLoading && data && (
        <ul className="mt-4 list-disc pl-6">
          {data?.categories?.map((cat: any) => (
            <div key={cat.id}>{cat.name}</div>
          ))}
        </ul>
      )} */}
    </div>
  );
}
