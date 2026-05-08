import { useEffect, useMemo, useState } from "react";
import { useFormik } from "formik";
import { ImagePlus, Trash2, Upload } from "lucide-react";
import * as Yup from "yup";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getImageUrl } from "@/lib/api";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const copyByMode = {
    create: {
        imageLabel: "Images",
        uploadTitle: "Upload NFT photos",
        submitLabel: "Create"
    },
    edit: {
        imageLabel: "Add Images",
        uploadTitle: "Upload more photos",
        submitLabel: "Save Changes"
    }
};

function getInitialValues(todo) {
    return {
        name: todo?.name || "",
        description: todo?.description || "",
        images: []
    };
}

function getValidationSchema(mode) {
    return Yup.object({
        name: Yup.string()
            .trim()
            .min(2, "Name must be at least 2 characters")
            .max(80, "Name must be 80 characters or less")
            .required("Name is required"),
        description: Yup.string()
            .trim()
            .min(2, "Description must be at least 2 characters")
            .max(400, "Description must be 400 characters or less")
            .required("Description is required"),
        images: Yup.array()
            .of(Yup.mixed()
                .test("file-type", "Only images are allowed", (file) => !file || file.type.startsWith("image/"))
                .test("file-size", "Each image must be 5MB or less", (file) => !file || file.size <= MAX_FILE_SIZE))
            .test("required-on-create", "Add at least one photo", (files) => mode === "edit" || Boolean(files?.length))
    });
}

function useFilePreviews(files) {
    const [previews, setPreviews] = useState([]);

    useEffect(() => {
        const nextPreviews = files.map((file) => ({
            name: file.name,
            url: URL.createObjectURL(file)
        }));

        setPreviews(nextPreviews);

        return () => {
            nextPreviews.forEach((preview) => URL.revokeObjectURL(preview.url));
        };
    }, [files]);

    return previews;
}

function FieldError({ message }) {
    return message ? <p className="text-sm text-rose-300">{message}</p> : null;
}

export function TodoForm({ mode, todo, submitting, imageDeletingId, onSubmit, onDeleteImage }) {
    const isEdit = mode === "edit";
    const copy = copyByMode[mode];
    const currentImages = todo?.images ?? [];
    const validationSchema = useMemo(() => getValidationSchema(mode), [mode]);

    const formik = useFormik({
        initialValues: getInitialValues(todo),
        enableReinitialize: true,
        validationSchema,
        onSubmit: async (values, helpers) => {
            await onSubmit({
                name: values.name.trim(),
                description: values.description.trim(),
                images: values.images
            });
            helpers.resetForm();
        }
    });

    const previews = useFilePreviews(formik.values.images);

    const getFieldError = (field) => {
        const error = formik.errors[field];
        return formik.touched[field] && error ? String(error) : null;
    };

    const handleFilesChange = (event) => {
        void formik.setFieldValue("images", Array.from(event.currentTarget.files || []));
    };

    return (
        <form onSubmit={formik.handleSubmit} className="grid gap-5">
            <div className="grid gap-2">
                <Label htmlFor={`${mode}-name`}>Name</Label>
                <Input
                    id={`${mode}-name`}
                    name="name"
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder="Monkey Ape"
                />
                <FieldError message={getFieldError("name")} />
            </div>

            <div className="grid gap-2">
                <Label htmlFor={`${mode}-description`}>Description</Label>
                <Textarea
                    id={`${mode}-description`}
                    name="description"
                    value={formik.values.description}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder="Shihami is the world's leading NFTs marketplace"
                />
                <FieldError message={getFieldError("description")} />
            </div>

            {isEdit && currentImages.length ? (
                <div className="grid gap-3">
                    <Label>Current Photos</Label>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {currentImages.map((image) => (
                            <div
                                key={image.id}
                                className="relative aspect-square overflow-hidden rounded-[6px] border border-white/10 bg-[#100819]"
                            >
                                <img
                                    src={getImageUrl(image.imageName)}
                                    alt={todo?.name || "NFT photo"}
                                    className="h-full w-full object-cover"
                                    loading="lazy"
                                />
                                <button
                                    type="button"
                                    title="Delete image"
                                    disabled={imageDeletingId === image.id}
                                    onClick={() => onDeleteImage?.(image.id)}
                                    className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-[6px] bg-rose-500/85 text-white transition hover:bg-rose-400 disabled:opacity-50"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            ) : null}

            <div className="grid gap-2">
                <Label htmlFor={`${mode}-images`}>{copy.imageLabel}</Label>
                <label
                    htmlFor={`${mode}-images`}
                    className="flex min-h-32 cursor-pointer flex-col items-center justify-center gap-3 rounded-[8px] border border-dashed border-fuchsia-400/45 bg-[#11081d] px-4 py-6 text-center transition hover:border-fuchsia-300 hover:bg-fuchsia-500/10"
                >
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-fuchsia-500/15 text-fuchsia-200">
                        <ImagePlus className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-semibold text-white">{copy.uploadTitle}</span>
                    <span className="text-xs text-white/45">PNG, JPG, JPEG up to 5MB</span>
                </label>
                <Input
                    id={`${mode}-images`}
                    name="images"
                    type="file"
                    accept="image/*"
                    multiple
                    className="sr-only"
                    onBlur={formik.handleBlur}
                    onChange={handleFilesChange}
                />
                <FieldError message={getFieldError("images")} />
            </div>

            {previews.length ? (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {previews.map((preview) => (
                        <div
                            key={preview.url}
                            className="overflow-hidden rounded-[6px] border border-white/10 bg-[#100819]"
                        >
                            <img src={preview.url} alt={preview.name} className="aspect-square w-full object-cover" />
                            <p className="truncate px-3 py-2 text-xs text-white/60">{preview.name}</p>
                        </div>
                    ))}
                </div>
            ) : null}

            <Button type="submit" variant="neon" disabled={submitting || formik.isSubmitting}>
                <Upload className="h-4 w-4" />
                {copy.submitLabel}
            </Button>
        </form>
    );
}
