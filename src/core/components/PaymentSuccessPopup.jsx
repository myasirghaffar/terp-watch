import PaymentStatusPopup from "./PaymentStatusPopup"
import { FaCheck } from "react-icons/fa"

const PaymentSuccessPopup = ({ isOpen, onClose, onContinue }) => {
  return (
    <PaymentStatusPopup
      isOpen={isOpen}
      onClose={onClose}
      icon={<FaCheck className="text-white text-2xl" />}
      title="SUCCESS"
      message="We are delighted to inform you that we received your payment."
      buttonText="Continue"
      buttonColor="green"
      onButtonClick={onClose}
    />
  )
}

export default PaymentSuccessPopup

