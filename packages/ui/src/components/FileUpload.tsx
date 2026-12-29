// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { Form, Spinner } from "react-bootstrap";
import { LuFileArchive, LuImage } from "react-icons/lu";
import { useEffect, useId, useRef, useState } from "react";
import { useUiTranslation } from "../hooks/useUiTranslation.js";
/** The upload platform hands out: where to send the file, and the upload it is checked as. */
interface CreatedUpload {
    upload: { id: string };
    uploadUrl: string;
    /** Where to send each part of a large file, the next `size` bytes of it, in place of `uploadUrl`. */
    parts?: { url: string; size: number }[];
}

interface Upload {
    id: string;
    status: string;
    key?: string | null;
}

/** The purpose of platform whose files are archives of the Workshop rather than pictures. */
const ARCHIVE_PURPOSE = "package_artifact";

/**
 * Types the storage takes, which it checks against the content of the file.
 */
const IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp"];

const MAX_SIZE = 5 * 1024 * 1024;

/**
 * Files of the Workshop are ZIP or JAR archives, a modpack of Minecraft taking hundreds of megabytes.
 */
const ARCHIVE_MAX_SIZE = 1024 * 1024 * 1024;

export interface FileUploadProps {
    label: string;
    /**
     * Name the storage key of the uploaded file is sent under, with `_key` after it, and its removal with `_remove`.
     * A file of the Workshop is sent as its upload, with `_upload` after it, and its name, with `_name`.
     */
    name?: string;
    /**
     * What the picture is for, a purpose of the uploads of platform. Without it, the picked file is only previewed.
     */
    purpose?: string;
    /** The route of the app that creates and checks the uploads of platform for the browser. */
    uploadsPath?: string;
    accept?: string;
    /** What is there now, shown until another file is picked. */
    previewUrl?: string | null;
    /**
     * A photo is previewed in a circle, an icon in a rounded square, a banner
     * in a wide strip, and any other file by its name only.
     */
    variant?: "photo" | "icon" | "banner" | "file";
    /** Proportions of the picture, as width / height, so its preview shows all of it. */
    aspectRatio?: string;
}

/**
 * The storage key of the picture of a form: the one that was uploaded, null when the picture was removed, or
 * undefined when it was left as it was.
 */
export function readImageKey(form: FormData, name: string): string | null | undefined {
    const key = form.get(`${name}_key`);

    if (typeof key === "string" && key) {
        return key;
    }

    return form.get(`${name}_remove`) ? null : undefined;
}

async function readJson<T>(response: Response): Promise<T> {
    const body = await response.json();
    if (!response.ok) {
        throw new Error(body.errors?.join(" "));
    }

    return body;
}

async function send(url: string, body: Blob, contentType?: string): Promise<boolean> {
    const response = await fetch(url, {
        method: "PUT",
        headers: contentType ? { "Content-Type": contentType } : undefined,
        body,
    });

    return response.ok;
}

/** Sends the file to the storage, trying each part of a large one up to three times. */
async function sendFile({ uploadUrl, parts }: CreatedUpload, file: File, contentType: string): Promise<boolean> {
    if (!parts?.length) {
        return send(uploadUrl, file, contentType);
    }

    let start = 0;

    for (const { url, size } of parts) {
        const part = file.slice(start, start + size);
        let sent = false;

        for (let attempt = 0; attempt < 3 && !sent; attempt++) {
            sent = await send(url, part).catch(() => false);
        }

        if (!sent) {
            return false;
        }

        start += size;
    }

    return true;
}

/**
 * Field a picture is picked in, by dropping it or choosing it. With a purpose,
 * the picture is sent straight to the storage, and the form gets its storage
 * key once it is checked; the form cannot be sent while that happens.
 */
export default function FileUpload({
    label,
    name,
    purpose,
    accept = purpose === ARCHIVE_PURPOSE ? ".zip,.jar,.mrpack" : purpose ? IMAGE_TYPES.join(",") : "image/*",
    previewUrl,
    variant = "photo",
    aspectRatio,
    uploadsPath = "/uploads",
}: FileUploadProps) {
    const { t } = useUiTranslation();
    const id = useId();
    const input = useRef<HTMLInputElement>(null);
    const [file, setFile] = useState<File | null>(null);
    const [pickedUrl, setPickedUrl] = useState<string | null>(null);
    const [dragging, setDragging] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [key, setKey] = useState<string | null>(null);
    const [uploadId, setUploadId] = useState<string | null>(null);
    const archive = purpose === ARCHIVE_PURPOSE;
    const [error, setError] = useState<string | null>(null);
    const preview = pickedUrl ?? previewUrl;

    useEffect(() => {
        if (!file || archive) {
            return;
        }

        const url = URL.createObjectURL(file);
        setPickedUrl(url);
        return () => URL.revokeObjectURL(url);
    }, [file]);

    // A form is not sent while its picture is still being uploaded.
    useEffect(() => {
        input.current?.setCustomValidity(uploading ? t("upload_in_progress") : "");
    }, [uploading, t]);

    async function upload(picked: File) {
        setKey(null);
        setUploadId(null);
        setError(null);

        // Browsers do not agree on the type of an archive, so it is told by its extension.
        const contentType = archive
            ? picked.name.endsWith(".jar")
                ? "application/java-archive"
                : "application/zip"
            : picked.type;

        if (
            archive
                ? !/\.(zip|jar|mrpack)$/.test(picked.name) || picked.size > ARCHIVE_MAX_SIZE
                : !IMAGE_TYPES.includes(picked.type) || picked.size > MAX_SIZE
        ) {
            setError(t(archive ? "upload_invalid_archive" : "upload_invalid_image"));
            return;
        }

        setUploading(true);

        try {
            const created = await readJson<CreatedUpload>(
                await fetch(uploadsPath, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ purpose, contentType, size: picked.size }),
                }),
            );

            if (!(await sendFile(created, picked, contentType))) {
                throw new Error(t("upload_failed"));
            }

            let result = await readJson<Upload>(await fetch(`${uploadsPath}/${created.upload.id}`, { method: "POST" }));

            // The file is checked for malware and converted before it is published.
            while (result.status === "processing") {
                await new Promise((resolve) => setTimeout(resolve, 1000));
                result = await readJson<Upload>(await fetch(`${uploadsPath}/${created.upload.id}`));
            }

            if (result.status !== "clean" || !result.key) {
                throw new Error(t(`upload_${result.status}`));
            }

            setKey(result.key);
            setUploadId(result.id);
        } catch (failure) {
            setError(failure instanceof Error && failure.message ? failure.message : t("upload_failed"));
        } finally {
            setUploading(false);
        }
    }

    function pick(picked: File | null) {
        setFile(picked);

        if (picked && purpose) {
            void upload(picked);
        }
    }

    return (
        <Form.Group>
            <Form.Label htmlFor={id} className="fw-medium">
                {label}
            </Form.Label>
            <label
                htmlFor={id}
                className={`file-upload d-flex align-items-center gap-3 p-3 ${dragging ? "file-upload-active" : ""}`}
                onDragOver={(event) => {
                    event.preventDefault();
                    setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(event) => {
                    event.preventDefault();
                    setDragging(false);
                    pick(event.dataTransfer.files[0] ?? null);
                }}
            >
                {variant === "file" ? (
                    <div className="file-upload-file flex-shrink-0 d-flex align-items-center justify-content-center">
                        <LuFileArchive size={24} />
                    </div>
                ) : preview ? (
                    <img
                        src={preview}
                        alt=""
                        className={`flex-shrink-0 object-fit-cover ${variant === "banner" ? "file-upload-banner" : "file-upload-file"} ${variant === "photo" ? "rounded-circle" : ""}`}
                        style={aspectRatio ? { width: "auto", aspectRatio } : undefined}
                    />
                ) : (
                    <div
                        className={`${variant === "banner" ? "file-upload-banner" : "file-upload-file"} flex-shrink-0 d-flex align-items-center justify-content-center`}
                        style={aspectRatio ? { width: "auto", aspectRatio } : undefined}
                    >
                        <LuImage size={24} />
                    </div>
                )}
                <div className="overflow-hidden">
                    <div>
                        {t("drag_and_drop_your_files_here_or")}{" "}
                        <span className="link-primary">{t("choose_files")}</span>
                    </div>
                    {file && (
                        <small className="d-flex align-items-center gap-2 text-truncate text-body-secondary">
                            {uploading && <Spinner size="sm" />}
                            {file.name}
                        </small>
                    )}
                </div>
            </label>
            <input
                id={id}
                ref={input}
                type="file"
                accept={accept}
                className="d-none"
                onChange={(event) => pick(event.target.files?.[0] ?? null)}
            />
            {error && <Form.Text className="d-block text-danger">{error}</Form.Text>}
            {name && key && !archive && <input type="hidden" name={`${name}_key`} value={key} />}
            {name && uploadId && archive && file && (
                <>
                    <input type="hidden" name={`${name}_upload`} value={uploadId} />
                    <input type="hidden" name={`${name}_name`} value={file.name} />
                </>
            )}
            {name && previewUrl && !key && (
                <Form.Check id={`${id}-remove`} name={`${name}_remove`} label={t("remove_image")} className="mt-2" />
            )}
        </Form.Group>
    );
}
