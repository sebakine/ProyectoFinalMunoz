export const categories = [
  { id: 'granos', name: 'Café en grano' },
  { id: 'molido', name: 'Café molido' },
  { id: 'cafeteras', name: 'Cafeteras' },
  { id: 'accesorios', name: 'Accesorios' },
]

export const getCategoryName = (categoryId) =>
  categories.find((category) => category.id === categoryId)?.name
