import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from "@heroui/react";
import { useState, type ReactNode } from "react";

interface Props {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    title?: string;
    message?: ReactNode;
    confirmText?: string;
    tone?: "danger" | "primary";
    onConfirm: () => unknown | Promise<unknown>;
    onClose?: () => void;
}

/** Yes/no dialog. Closes itself after onConfirm resolves. */
export default function ConfirmModal({ isOpen, onOpenChange, title = "Are you sure?", message, confirmText = "Delete", tone = "danger", onConfirm, onClose }: Props) {
    const [busy, setBusy] = useState(false);
    return (
        <Modal isOpen={isOpen} onOpenChange={onOpenChange} onClose={onClose} placement="center" classNames={{ base: "m-3 rounded-2xl" }}>
            <ModalContent>
                {(close) => (
                    <>
                        <ModalHeader className="text-[17px] font-extrabold">{title}</ModalHeader>
                        <ModalBody><div className="ad-modal-danger">{message || "This cannot be undone."}</div></ModalBody>
                        <ModalFooter>
                            <button type="button" className="ad-btn ad-btn-outline" onClick={close} disabled={busy}>Cancel</button>
                            <button type="button" className={`ad-btn ${tone === "danger" ? "ad-btn-danger" : "ad-btn-primary"}`} disabled={busy}
                                onClick={async () => { setBusy(true); try { await onConfirm(); close(); } finally { setBusy(false); } }}>
                                {busy ? "Please wait…" : confirmText}
                            </button>
                        </ModalFooter>
                    </>
                )}
            </ModalContent>
        </Modal>
    );
}
