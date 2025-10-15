import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { postNewsletterSubscriber } from "../../store/blogs/blogSlice";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.blogs);

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,10}$/;
    return regex.test(email);
  };

  const handleSubscribe = () => {
    if (!email.trim()) {
      setErrorMsg("Email is required");
      return;
    }

    if (!validateEmail(email)) {
      setErrorMsg("Please enter a valid email address");
      return;
    }

    setErrorMsg("");
    dispatch(postNewsletterSubscriber(email));
    setEmail("");
  };

  return (
    <div className='container mx-auto px-4 text-center bg-primary py-16 sm:rounded-xl my-5 max-w-7xl sm:my-10'>
      <h2 className='text-2xl md:text-3xl font-bold text-white mb-4'>Sign Up For Our Newsletter</h2>
      <p className='text-white/80 mb-6 max-w-xl mx-auto'>
      Stay informed. Get industry news, product launches, and expert insights delivered to your inbox.
      </p>
      <div className='flex flex-col items-center max-w-sm mx-auto relative px-4 w-full'>
        <div className='flex w-full relative'>
          <input
            type='email'
            placeholder='Email'
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrorMsg("");
            }}
            className={`flex-1 px-4 py-3 rounded-full focus:outline-none ${errorMsg ? "border border-red-500" : ""}`}
          />
          <button
            onClick={handleSubscribe}
            className='bg-secondary text-primary px-6 py-3 rounded-full hover:bg-secondary-light transition-colors absolute right-0 font-bold disabled:opacity-70'
            disabled={loading}
          >
            {loading ? "Sending" : "Send"}
          </button>
        </div>
        {errorMsg && <small className='text-red-500 mt-2 text-left w-full px-2'>{errorMsg}</small>}
      </div>
    </div>
  );
};

export default Newsletter;
