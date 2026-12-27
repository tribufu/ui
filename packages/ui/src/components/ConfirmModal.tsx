// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { useId, type ReactNode } from "react";
import { Button, Modal } from "react-bootstrap";
import { useUiTranslation } from "../hooks/useUiTranslation.js";

export interface ConfirmModalProps {
    show: boolean;
    title: string;
    children?: ReactNode;
    confirmLabel: string;
    cancelLabel?: string;
    /** `danger` for what cannot be undone. */
    variant?: "primary" | "danger";
    onConfirm: () => void;
    onHide: () => void;
}

/** Asks before an action. */
export default function ConfirmModal({
    show,
    title,
    children,
    confirmLabel,
    cancelLabel,
    variant = "primary",
    onConfirm,
    onHide,
}: ConfirmModalProps) {
    const { t } = useUiTranslation();
    const titleId = useId();

    return (
        <Modal show={show} onHide={onHide} backdrop="static" centered aria-labelledby={titleId}>
            <Modal.Header closeButton closeLabel={t("close")}>
                <Modal.Title as="h5" id={titleId}>
                    {title}
                </Modal.Title>
            </Modal.Header>
            {children && <Modal.Body>{children}</Modal.Body>}
            <Modal.Footer>
                <Button variant="secondary" onClick={onHide} autoFocus={variant === "danger"}>
                    {cancelLabel ?? t("cancel")}
                </Button>
                <Button variant={variant} onClick={onConfirm}>
                    {confirmLabel}
                </Button>
            </Modal.Footer>
        </Modal>
    );
}
