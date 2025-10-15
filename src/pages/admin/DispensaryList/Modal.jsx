import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Spinner } from "flowbite-react";
import SpinnerMini from "../../../core/components/SpinnerMini";
import { useParams } from "react-router-dom";

const dispensaryItems = ["Surterra", "TrulieveFlowerList", "SunburnFlower", "Curaleaf", "Flowery", "MUV", "Vidacann", "GrowHealth"];

const Modal = ({ isOpen, onClose, submitHandler, initialValues, isEditing, loading }) => {
  const {dispensaryType} = useParams()
  const validationSchema = Yup.object({
    category: Yup.string().trim().required("Type is required"),
    strain: Yup.string().trim().required("Strain is required"),
    terpenes: Yup.string().trim().required("Terpenes are required"),
    thc: Yup.number().required("THC is required").min(0, "THC must be a positive number").max(100, "THC must be less than or equal to 100"),
    information: Yup.string().trim().required("Information is required"),
  });

  const formik = useFormik({
    initialValues: {
      category: dispensaryType,
      strain: initialValues?.strain || "",
      terpenes: initialValues?.terpenes || "",
      thc: initialValues?.thc || "",
      information: initialValues?.information || "",
    },
    validationSchema,
    onSubmit: (values) => {
      submitHandler(values);
      onClose();
    },
  });

  if (!isOpen) return null;

  return (
    <div
      className='fixed inset-0 flex items-center justify-center z-50'
      style={{
        backdropFilter: "blur(5px) brightness(0.5)",
      }}
      onClick={onClose}
    >
      <div className='bg-white p-6 rounded-lg shadow-lg w-full max-w-md' onClick={(e) => e.stopPropagation()}>
        <h2 className='text-xl font-semibold mb-4'>{isEditing ? "Edit Entry" : "Create New Entry"}</h2>
        <form onSubmit={formik.handleSubmit}>
          {/* <div className='mb-4'>
            <label htmlFor='type' className='block text-gray-700'>
              Type
            </label>
            <select
              id='type'
              name='type'
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.type}
              className='w-full p-2 mt-2 border border-gray-300 rounded-md'
            >
              {dispensaryItems.map((el) => (
                <option value={el}>{el}</option>
              ))}
            </select>
            {formik.touched.type && formik.errors.type && <div className='text-red-500 text-sm mt-1'>{formik.errors.type}</div>}
          </div> */}

          <div className='mb-4'>
            <label htmlFor='strain' className='block text-gray-700'>
              Strain
            </label>
            <input
              id='strain'
              name='strain'
              type='text'
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.strain}
              className='w-full p-2 mt-2 border border-gray-300 rounded-md'
            />
            {formik.touched.strain && formik.errors.strain && <div className='text-red-500 text-sm mt-1'>{formik.errors.strain}</div>}
          </div>

          <div className='mb-4'>
            <label htmlFor='terpenes' className='block text-gray-700'>
              Terpenes
            </label>
            <input
              id='terpenes'
              name='terpenes'
              type='text'
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.terpenes}
              className='w-full p-2 mt-2 border border-gray-300 rounded-md'
            />
            {formik.touched.terpenes && formik.errors.terpenes && <div className='text-red-500 text-sm mt-1'>{formik.errors.terpenes}</div>}
          </div>

          <div className='mb-4'>
            <label htmlFor='thc' className='block text-gray-700'>
              THC (%)
            </label>
            <input
              id='thc'
              name='thc'
              type='number'
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.thc}
              className='w-full p-2 mt-2 border border-gray-300 rounded-md'
            />
            {formik.touched.thc && formik.errors.thc && <div className='text-red-500 text-sm mt-1'>{formik.errors.thc}</div>}
          </div>

          <div className='mb-4'>
            <label htmlFor='information' className='block text-gray-700'>
              Information
            </label>
            <textarea
              id='information'
              name='information'
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.information}
              className='w-full p-2 mt-2 border border-gray-300 rounded-md'
            />
            {formik.touched.information && formik.errors.information && <div className='text-red-500 text-sm mt-1'>{formik.errors.information}</div>}
          </div>

          {loading ? <SpinnerMini/> :<div className='flex justify-between'>
            <button type='button' onClick={onClose} className='py-2 px-4 bg-gray-300 text-gray-700 rounded-md'>
              Cancel
            </button>
            <button type='submit' className='py-2 px-4 text-gray-700 rounded-md' style={{ backgroundColor: "#EFC368" }}>
              {isEditing ? "Update" : "Create"}
            </button>
          </div>}
        </form>
      </div>
    </div>
  );
};

export default Modal;
