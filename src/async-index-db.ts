interface InitStoreOptions {
  bdName: string
  storeName: string
  dbVersion?: number
  storeOptions?: IDBObjectStoreParameters
}

function asyncIndexedDBOpen({ bdName, dbVersion = 1, storeName, storeOptions }: InitStoreOptions) {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(bdName, dbVersion)

    request.onupgradeneeded = () => {
      const db = request.result

      console.log({ storeName })

      if (!db.objectStoreNames.contains(storeName)) {
        db.createObjectStore(storeName, storeOptions)
      }
    };

    request.onsuccess = () => {
      const db = request.result
      resolve(db)
    }

    request.onerror = () => {
      reject(`Error opening database: ${request.error}`)
    }
  })
}

export default async function asyncIndexDBStore<T>(options: InitStoreOptions) {
  const { storeName } = options
  const db = await asyncIndexedDBOpen(options)

  const createStore = (mode?: IDBTransactionMode)=> {
    const transaction = db.transaction(storeName, mode)

    return transaction.objectStore(storeName)
  }

  return {
    add(data: T, key?: IDBValidKey) {
      const store = createStore("readwrite")
      const request = store.add(data, key)

      return new Promise<IDBValidKey>((resolve, reject) => {
        request.onsuccess = () => resolve(request.result)
        request.onerror = () => reject(`Error adding data: ${request.error}`)
      })
    },
    clear() {
      const store = createStore("readwrite")
      const request = store.clear()

      return new Promise<void>((resolve, reject) => {
        request.onsuccess = () => resolve()
        request.onerror = () => reject(`Error clearing store: ${request.error}`)
      })
    },
    count() {
      return Promise.reject('not implemented')
    },
    createIndex() {
      return Promise.reject('not implemented')
    },
    delete(query: IDBValidKey | IDBKeyRange) {
      const store = createStore("readwrite")
      const request = store.delete(query)

      return new Promise<true>((resolve, reject) => {
        request.onsuccess = () => resolve(true)
        request.onerror = () => reject(`Error deleting data: ${request.error}`)
      })
    },
    deleteIndex() {
      return Promise.reject('not implemented')
    },
    get(query: IDBValidKey | IDBKeyRange) {
      const store = createStore("readonly")
      const request = store.get(query)

      return new Promise<T>((resolve, reject) => {
        request.onsuccess = () => resolve(request.result)
        request.onerror = () => reject(`Error getting data: ${request.error}`)
      });
    },
    getAll(query?: IDBValidKey | IDBKeyRange | null, count?: number) {
      const store =createStore("readonly")
      const request = store.getAll(query, count)

      return new Promise<T[]>((resolve, reject) => {
        request.onsuccess = () => resolve(request.result)
        request.onerror = () => reject(`Error fetching all data: ${request.error}`)
      })
    },
    getAllKeys() {
      return Promise.reject('not implemented')
    },
    getKey() {
      return Promise.reject('not implemented')
    },
    index() {
      return Promise.reject('not implemented')
    },
    openCursor() {
      return Promise.reject('not implemented')
    },
    openKeyCursor() {
      return Promise.reject('not implemented')
    },
    put(data: T, key?: IDBValidKey) {
      const store = createStore("readwrite")
      const request = store.put(data, key)

      return new Promise<IDBValidKey>((resolve, reject) => {
        request.onsuccess = () => resolve(request.result)
        request.onerror = () => reject(`Error adding/updating data: ${request.error}`)
      })
    },
  }
}
