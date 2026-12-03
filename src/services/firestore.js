import {
  addDoc,
  collection,
  doc,
  documentId,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  where,
  writeBatch,
} from 'firebase/firestore'
import { db, isFirebaseConfigured } from '../firebase/config'

const PRODUCTS = 'products'
const ORDERS = 'orders'

const checkConfig = () => {
  if (!isFirebaseConfigured) {
    throw new Error('Firebase no está configurado. Revisá el archivo .env (ver README).')
  }
}

// Devuelve todos los productos o solo los de una categoría
export const getProducts = async (categoryId) => {
  checkConfig()
  const productsRef = collection(db, PRODUCTS)
  const productsQuery = categoryId
    ? query(productsRef, where('category', '==', categoryId))
    : productsRef

  const snapshot = await getDocs(productsQuery)
  return snapshot.docs
    .map((productDoc) => ({ id: productDoc.id, ...productDoc.data() }))
    .sort((a, b) => a.title.localeCompare(b.title))
}

// Devuelve un producto por id, o null si no existe
export const getProductById = async (itemId) => {
  checkConfig()
  const productSnap = await getDoc(doc(db, PRODUCTS, itemId))
  return productSnap.exists() ? { id: productSnap.id, ...productSnap.data() } : null
}

// Crea la orden y descuenta stock en una sola operación.
// Si algún producto no tiene stock suficiente, no se genera la orden.
export const createOrder = async ({ buyer, items, total }) => {
  checkConfig()
  const ids = items.map((item) => item.id)
  const productsQuery = query(collection(db, PRODUCTS), where(documentId(), 'in', ids))
  const snapshot = await getDocs(productsQuery)

  const batch = writeBatch(db)
  const outOfStock = []

  snapshot.docs.forEach((productDoc) => {
    const { stock, title } = productDoc.data()
    const cartItem = items.find((item) => item.id === productDoc.id)

    if (stock >= cartItem.quantity) {
      batch.update(productDoc.ref, { stock: stock - cartItem.quantity })
    } else {
      outOfStock.push({ id: productDoc.id, title, stock })
    }
  })

  if (outOfStock.length > 0) {
    return { orderId: null, outOfStock }
  }

  await batch.commit()

  const orderRef = await addDoc(collection(db, ORDERS), {
    buyer,
    items: items.map(({ id, title, price, quantity }) => ({ id, title, price, quantity })),
    total,
    date: serverTimestamp(),
    status: 'generada',
  })

  return { orderId: orderRef.id, outOfStock: [] }
}
