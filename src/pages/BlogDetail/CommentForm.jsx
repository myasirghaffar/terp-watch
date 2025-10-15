import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Button from "./Button";
import { fetchBlogById, postComment } from "../../store/blogs/blogSlice";
import { useParams } from "react-router-dom";
const validationSchema = Yup.object({
  message: Yup.string().min(10, "Message must be at least 10 characters").required("Message is required"),
});

function CommentForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  const { user } = useSelector((state) => state.userAuth);
  const { loading = false } = useSelector((state) => state.blog || {});

  const formik = useFormik({
    initialValues: {
      message: "",
    },
    validationSchema,
    onSubmit: (values, { resetForm }) => {
      if (user?.user?.role !== 'user') {
       return toast.error("Please login as a user to post a comment");
      }

      try {
        const data = {
          comment: values.message,
        };
        dispatch(
          postComment({
            blogId: id,
            commentData: data,
            token: user?.token,
            callback: () => {
              resetForm();
              dispatch(fetchBlogById(id));
            },
          })
        );
      } catch (err) {
        console.error("Error posting comment:", err);
      }
    },
  });

  return (
    <div className='mt-8'>
      <h2 className='text-2xl text-primary mb-6 font-nunito font-extrabold text-[36px]'>Leave a Reply</h2>
      <form className="p-1" onSubmit={formik.handleSubmit}>
        <div className='mb-4'>
          <label htmlFor='message' className='block text-sm text-primary mb-1 font-nunito font-bold text-[17px] leading-[22px] tracking-[0px]'>
            Message
          </label>
          <textarea
            id='message'
            name='message'
            value={formik.values.message}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            rows='6'
            className='w-full px-3 py-2 border border-gray-300 rounded-[1.25rem] focus:outline-none focus:ring-2 focus:ring-primary font-montserrat font-normal text-[14px] leading-[22px] tracking-[0px]'
            placeholder='Type Your Message'
          ></textarea>
          {formik.touched.message && formik.errors.message && <p className='text-red-500 text-sm mt-1'>{formik.errors.message}</p>}
        </div>
        <div>
          <Button className='bg-secondary' type='submit' disabled={loading}>
            {loading ? "Submitting..." : "Submit"}
          </Button>
        </div>
      </form>
    </div>
  );
}

export default CommentForm;
