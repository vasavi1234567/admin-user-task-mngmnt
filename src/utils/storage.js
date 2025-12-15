export const saveTodos = (todos) => {
  localStorage.setItem("todos", JSON.stringify(todos));
};

export const getTodos = () => {
  const storedTodos = localStorage.getItem("todos");
  return storedTodos ? JSON.parse(storedTodos) : [];
};
