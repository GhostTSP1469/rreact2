import axios from 'axios';

const api = axios.create({
  baseURL: '',
});

function getData(res) {
  return res.data.data;
}

export async function getTodos(query, pageNumber, pageSize) {
  const res = await api.get('/api/to-dos', {
    params: {
      query,
      PageNumber: pageNumber,
      PageSize: pageSize,
    },
  });

  return getData(res);
}

export async function getTodoById(id) {
  const res = await api.get(`/api/to-dos/${id}`);
  return getData(res);
}

export async function addTodo(values) {
  const formData = new FormData();

  formData.append('Name', values.name);
  formData.append('Description', values.description);

  for (let i = 0; i < values.images.length; i += 1) {
    formData.append('Images', values.images[i]);
  }

  const res = await api.post('/api/to-dos', formData);
  return getData(res);
}

export async function editTodo(values) {
  const res = await api.put('/api/to-dos', {
    id: values.id,
    name: values.name,
    description: values.description,
  });

  return getData(res);
}

export async function deleteTodo(id) {
  const res = await api.delete('/api/to-dos', {
    params: { id },
  });

  return getData(res);
}

export async function changeCompleted(id) {
  const res = await api.put('/completed', null, {
    params: { id },
  });

  return getData(res);
}

export function getImageUrl(imageName) {
  return `https://to-dos-api.softclub.tj/images/${imageName}`;
}
