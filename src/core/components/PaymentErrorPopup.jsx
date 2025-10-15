import PaymentStatusPopup from "./PaymentStatusPopup"
import { FaQuestion } from "react-icons/fa"

const PaymentErrorPopup = ({ isOpen, onClose, onContinue }) => {
  return (
    <PaymentStatusPopup
      isOpen={isOpen}
      onClose={onClose}
      icon={<FaQuestion className="text-white text-2xl" />}
      title="ERROR"
      message="Unfortunately we have an issue with your payment, try again later."
      buttonText="Continue"
      buttonColor="red"
      onButtonClick={onClose}
    />
  )
}

export default PaymentErrorPopup

