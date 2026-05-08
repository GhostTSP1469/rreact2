import axios from "axios";
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "/softclub";
const imageBaseUrl = import.meta.env.VITE_IMAGE_BASE_URL || "https://to-dos-api.softclub.tj/images";
const client = axios.create({
    baseURL: apiBaseUrl
});
function toApiError(error) {
    if (axios.isAxiosError(error)) {
        const axiosError = error;
        const errors = axiosError.response?.data?.errors;
        if (errors?.length) {
            return errors.join(" ");
        }
        return axiosError.message;
    }
    return error instanceof Error ? error.message : "Something went wrong";
}
function unwrap(response) {
    const payload = response.data;
    if (payload.errors?.length) {
        throw new Error(payload.errors.join(" "));
    }
    return payload.data;
}
function createTodoFormData(payload) {
    const formData = new FormData();
    payload.images.forEach((file) => {
        formData.append("Images", file);
    });
    formData.append("Name", payload.name);
    formData.append("Description", payload.description);
    return formData;
}
export function getImageUrl(imageName) {
    return `${imageBaseUrl}/${imageName}`;
}
export async function fetchTodos(query, pageNumber, pageSize) {
    try {
        const response = await client.get("/api/to-dos", {
            params: {
                query: query || undefined,
                PageNumber: pageNumber,
                PageSize: pageSize
            }
        });
        return unwrap(response);
    }
    catch (error) {
        throw new Error(toApiError(error));
    }
}
export async function getTodo(todoId) {
    try {
        const response = await client.get(`/api/to-dos/${todoId}`);
        return unwrap(response);
    }
    catch (error) {
        throw new Error(toApiError(error));
    }
}
export async function createTodo(payload) {
    try {
        const response = await client.post("/api/to-dos", createTodoFormData(payload));
        return unwrap(response);
    }
    catch (error) {
        throw new Error(toApiError(error));
    }
}
export async function updateTodo(todoId, payload) {
    try {
        const response = await client.put("/api/to-dos", {
            id: todoId,
            name: payload.name,
            description: payload.description
        });
        return unwrap(response);
    }
    catch (error) {
        throw new Error(toApiError(error));
    }
}
export async function addTodoImages(todoId, images) {
    if (!images.length) {
        return null;
    }
    try {
        const formData = new FormData();
        images.forEach((file) => {
            formData.append("Images", file);
        });
        const response = await client.post(`/api/to-dos/${todoId}/images`, formData);
        return unwrap(response);
    }
    catch (error) {
        throw new Error(toApiError(error));
    }
}
export async function deleteTodo(todoId) {
    try {
        const response = await client.delete("/api/to-dos", {
            params: { id: todoId }
        });
        return unwrap(response);
    }
    catch (error) {
        throw new Error(toApiError(error));
    }
}
export async function deleteTodoImage(imageId) {
    try {
        const response = await client.delete(`/api/to-dos/images/${imageId}`);
        return unwrap(response);
    }
    catch (error) {
        throw new Error(toApiError(error));
    }
}
export async function toggleCompleted(todoId) {
    try {
        const response = await client.put("/completed", null, {
            params: { id: todoId }
        });
        return unwrap(response);
    }
    catch (error) {
        throw new Error(toApiError(error));
    }
}
