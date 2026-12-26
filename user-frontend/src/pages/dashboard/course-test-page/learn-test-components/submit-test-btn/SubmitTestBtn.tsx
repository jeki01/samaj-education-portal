import { useDisclosure } from "@heroui/react";
import SubmitConfirmModal from "../submit-confirmation-modal/SubmitConfirmModal";
import { type FinalSubmitTest_BodyData } from "@/services/my-learning.service";

export default function SubmitTestBtn({ handleSubmitQuizz }: SubmitTestBtnProp) {
  const { isOpen, onClose, onOpen, onOpenChange } = useDisclosure();
  return (
    <>
      <button onClick={onOpen} className="tp-btn tp-btn-primary tp-btn-submit">Submit Test</button>
      <SubmitConfirmModal
        isOpen={isOpen}
        onClose={onClose}
        onOpenChange={onOpenChange}
        handleSubmitQuizz={handleSubmitQuizz}
      />
    </>
  )
}

interface SubmitTestBtnProp {
  handleSubmitQuizz: (data: FinalSubmitTest_BodyData) => void,
  QueProgress: number
}
