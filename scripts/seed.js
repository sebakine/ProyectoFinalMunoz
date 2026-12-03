// Carga los productos de products.json en la colección "products" de Firestore.
// Uso: npm run seed   (lee las credenciales del archivo .env)
import { readFile } from 'node:fs/promises'
import { initializeApp } from 'firebase/app'
import { collection, doc, getDocs, getFirestore, writeBatch } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID,
}

if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
  console.error('Faltan las variables de entorno de Firebase. Creá el archivo .env (ver .env.example).')
  process.exit(1)
}

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

const products = JSON.parse(await readFile(new URL('./products.json', import.meta.url), 'utf-8'))
const productsRef = collection(db, 'products')

// Borra los productos existentes para no duplicarlos
const existing = await getDocs(productsRef)
const batch = writeBatch(db)
existing.docs.forEach((productDoc) => batch.delete(productDoc.ref))
products.forEach((product) => batch.set(doc(productsRef), product))
await batch.commit()

console.log(`Listo: se cargaron ${products.length} productos en Firestore.`)
process.exit(0)
